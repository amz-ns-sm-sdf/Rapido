import express from 'express';
import paymentService from '../services/paymentService.js';

const router = express.Router();

// Create payment order
router.post('/create-order', async (req, res) => {
  try {
    const { rideId, amount } = req.body;
    const userId = req.user.userId;

    const payment = await paymentService.createOrder(rideId, amount);

    res.json({
      orderId: payment.id,
      amount,
      rideId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify payment
router.post('/verify', async (req, res) => {
  try {
    const { rideId, razorpayPaymentId, razorpaySignature } = req.body;

    const payment = await paymentService.verifyPayment(rideId, razorpayPaymentId, razorpaySignature);

    res.json({ message: 'Payment verified', payment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add wallet balance
router.post('/wallet/add', async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.user.userId;

    const transaction = await paymentService.addWalletBalance(
      userId,
      amount,
      'credit',
      'Wallet top-up'
    );

    res.json({ message: 'Wallet credited', transaction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get wallet history
router.get('/wallet/history', async (req, res) => {
  try {
    const userId = req.user.userId;
    const { limit = 20 } = req.query;

    const history = await paymentService.getWalletHistory(userId, limit);

    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
