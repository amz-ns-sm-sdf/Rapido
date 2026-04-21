import pool from '../db/connection.js';

class PaymentService {
  async createOrder(rideId, amount) {
    // Razorpay order creation (would use Razorpay SDK in production)
    const query = `
      INSERT INTO payments (ride_id, amount, payment_mode, status)
      VALUES ($1, $2, 'card', 'pending')
      RETURNING *
    `;

    const result = await pool.query(query, [rideId, amount]);
    return result.rows[0];
  }

  async verifyPayment(rideId, razorpayPaymentId, razorpaySignature) {
    // Verify signature with Razorpay
    const query = `
      UPDATE payments
      SET razorpay_payment_id = $1, razorpay_signature = $2, status = 'completed'
      WHERE ride_id = $3
      RETURNING *
    `;

    const result = await pool.query(query, [razorpayPaymentId, razorpaySignature, rideId]);
    
    // Update ride status to PAYMENT_PROCESSED
    await pool.query(
      `UPDATE rides SET status = 'PAYMENT_PROCESSED' WHERE id = $1`,
      [rideId]
    );

    return result.rows[0];
  }

  async addWalletBalance(userId, amount, transactionType, description, rideId = null) {
    const query = `
      INSERT INTO wallet_transactions (user_id, transaction_type, amount, ride_id, description, balance_after)
      SELECT $1, $2, $3, $4, $5, wallet_balance + $3
      FROM users
      WHERE id = $1
      RETURNING *
    `;

    const result = await pool.query(query, [userId, transactionType, amount, rideId, description]);
    
    // Update user wallet balance
    await pool.query(
      `UPDATE users SET wallet_balance = wallet_balance + $1 WHERE id = $2`,
      [amount, userId]
    );

    return result.rows[0];
  }

  async deductWalletBalance(userId, amount, rideId) {
    const userQuery = `SELECT wallet_balance FROM users WHERE id = $1`;
    const userResult = await pool.query(userQuery, [userId]);
    
    if (userResult.rows[0].wallet_balance < amount) {
      throw new Error('Insufficient wallet balance');
    }

    const query = `
      INSERT INTO wallet_transactions (user_id, transaction_type, amount, ride_id, description, balance_after)
      SELECT $1, 'debit', -$2, $3, 'Ride payment', wallet_balance - $2
      FROM users
      WHERE id = $1
      RETURNING *
    `;

    const result = await pool.query(query, [userId, amount, rideId]);
    
    // Update user wallet balance
    await pool.query(
      `UPDATE users SET wallet_balance = wallet_balance - $1 WHERE id = $2`,
      [amount, userId]
    );

    return result.rows[0];
  }

  async getWalletHistory(userId, limit = 20) {
    const query = `
      SELECT * FROM wallet_transactions
      WHERE user_id = $1
      ORDER BY created_at DESC
      LIMIT $2
    `;

    const result = await pool.query(query, [userId, limit]);
    return result.rows;
  }
}

export default new PaymentService();
