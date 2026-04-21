import express from 'express';
import authService from '../services/authService.js';

const router = express.Router();

// Send OTP
router.post('/send-otp', async (req, res) => {
  try {
    const { phone, userType } = req.body;

    if (!phone) {
      return res.status(400).json({ error: 'Phone number required' });
    }

    const otp = await authService.sendOTP(phone);
    res.json({ message: 'OTP sent', otp });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify OTP and login
router.post('/verify-otp', async (req, res) => {
  try {
    const { phone, otp, name, userType } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({ error: 'Phone and OTP required' });
    }

    const verified = await authService.verifyOTP(phone, otp);

    if (!verified) {
      return res.status(401).json({ error: 'Invalid OTP' });
    }

    const user = await authService.getOrCreateUser(phone, name || 'User', userType || 'passenger');
    const token = authService.generateToken(user.id, userType || 'passenger');

    res.json({
      token,
      user: {
        id: user.id,
        phone: user.phone,
        name: user.name,
        userType
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
