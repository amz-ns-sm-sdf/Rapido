import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { jsonDB } from '../db/connection.js';

class AuthService {
  async sendOTP(phone) {
    // In production, use Twilio
    const otp = Math.floor(100000 + Math.random() * 900000);
    // Store OTP in Redis with 5 min expiry
    console.log(`📱 OTP for ${phone}: ${otp}`);
    return otp;
  }

  async verifyOTP(phone, otp) {
    // Verify against Redis
    // For demo, always return true
    console.log(`✅ OTP verified for ${phone}`);
    return true;
  }

  async getOrCreateUser(phone, name, userType = 'passenger') {
    const table = userType === 'passenger' ? 'users' : 'captains';

    // Find existing user/captain
    const existingUser = jsonDB.findOne(table, user => user.phone === phone);

    if (existingUser) {
      console.log(`👤 Found existing ${userType}: ${existingUser.name}`);
      return existingUser;
    }

    // Create new user/captain
    const newUser = {
      phone,
      name,
      user_type: userType,
      wallet_balance: 0.00
    };

    if (userType === 'captain') {
      newUser.vehicle_type = 'bike';
      newUser.status = 'offline';
      newUser.rating = 5.0;
      newUser.current_location = { lat: 12.9716, lng: 77.5946 };
    }

    const createdUser = jsonDB.insert(table, newUser);
    console.log(`✨ Created new ${userType}: ${createdUser.name}`);
    return createdUser;
  }

  generateToken(userId, userType) {
    return jwt.sign(
      { userId, userType },
      process.env.JWT_SECRET || 'demo-secret-key',
      { expiresIn: process.env.JWT_EXPIRY || '7d' }
    );
  }

  async updateUserLocation(userId, lat, lng) {
    const updatedCaptain = jsonDB.update('captains', userId, {
      current_location: { lat: parseFloat(lat), lng: parseFloat(lng) }
    });

    if (updatedCaptain) {
      console.log(`📍 Updated location for captain ${userId}: ${lat}, ${lng}`);
    }

    return updatedCaptain;
  }
}

export default new AuthService();
