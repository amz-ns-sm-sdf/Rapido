import { jsonDB } from '../db/connection.js';

class PaymentService {
  async createOrder(rideId, amount) {
    // Mock Razorpay order creation
    const orderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const payment = {
      ride_id: rideId,
      amount: parseFloat(amount),
      payment_mode: 'wallet',
      status: 'pending',
      razorpay_order_id: orderId
    };

    const createdPayment = jsonDB.insert('payments', payment);
    console.log(`💳 Created payment order: ${createdPayment.id} for ₹${amount}`);
    return createdPayment;
  }

  async verifyPayment(rideId, razorpayPaymentId, razorpaySignature) {
    // Mock payment verification
    const updatedPayment = jsonDB.update('payments',
      jsonDB.findOne('payments', p => p.ride_id === rideId)?.id,
      {
        razorpay_payment_id: razorpayPaymentId,
        razorpay_signature: razorpaySignature,
        status: 'completed',
        completed_at: new Date().toISOString()
      }
    );

    if (updatedPayment) {
      // Update ride status to PAYMENT_PROCESSED
      jsonDB.update('rides', rideId, {
        status: 'PAYMENT_PROCESSED',
        payment_completed_at: new Date().toISOString()
      });

      console.log(`✅ Payment verified for ride ${rideId}`);
    }

    return updatedPayment;
  }

  async addWalletBalance(userId, amount, transactionType, description, rideId = null) {
    const user = jsonDB.findOne('users', u => u.id === userId) ||
                 jsonDB.findOne('captains', c => c.id === userId);

    if (!user) {
      throw new Error('User not found');
    }

    const currentBalance = user.wallet_balance || 0;
    const newBalance = currentBalance + parseFloat(amount);

    // Update user balance
    const table = user.user_type === 'captain' ? 'captains' : 'users';
    jsonDB.update(table, userId, { wallet_balance: newBalance });

    // Create transaction record
    const transaction = {
      user_id: userId,
      transaction_type: transactionType,
      amount: parseFloat(amount),
      ride_id: rideId,
      description: description,
      balance_after: newBalance
    };

    const createdTransaction = jsonDB.insert('wallet_transactions', transaction);
    console.log(`💰 Added ₹${amount} to ${user.name}'s wallet (Balance: ₹${newBalance})`);
    return createdTransaction;
  }

  async deductWalletBalance(userId, amount, rideId) {
    const user = jsonDB.findOne('users', u => u.id === userId) ||
                 jsonDB.findOne('captains', c => c.id === userId);

    if (!user) {
      throw new Error('User not found');
    }

    const currentBalance = user.wallet_balance || 0;
    if (currentBalance < amount) {
      throw new Error('Insufficient wallet balance');
    }

    const newBalance = currentBalance - parseFloat(amount);

    // Update user balance
    const table = user.user_type === 'captain' ? 'captains' : 'users';
    jsonDB.update(table, userId, { wallet_balance: newBalance });

    // Create transaction record
    const transaction = {
      user_id: userId,
      transaction_type: 'debit',
      amount: -parseFloat(amount),
      ride_id: rideId,
      description: 'Ride payment',
      balance_after: newBalance
    };

    const createdTransaction = jsonDB.insert('wallet_transactions', transaction);
    console.log(`💸 Deducted ₹${amount} from ${user.name}'s wallet (Balance: ₹${newBalance})`);
    return createdTransaction;
  }

  async getWalletHistory(userId, limit = 20) {
    const transactions = jsonDB.query('wallet_transactions', {
      where: t => t.user_id === userId,
      orderBy: 'created_at',
      order: 'desc',
      limit
    });

    console.log(`📊 Retrieved ${transactions.length} wallet transactions for user ${userId}`);
    return transactions;
  }
}

export default new PaymentService();
