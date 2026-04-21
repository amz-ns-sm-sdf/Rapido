import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import pool from '../db/connection.js';

class AuthService {
  async sendOTP(phone) {
    // In production, use Twilio
    const otp = Math.floor(100000 + Math.random() * 900000);
    // Store OTP in Redis with 5 min expiry
    console.log(`OTP for ${phone}: ${otp}`);
    return otp;
  }

  async verifyOTP(phone, otp) {
    // Verify against Redis
    // For demo, always return true
    return true;
  }

  async getOrCreateUser(phone, name, userType = 'passenger') {
    const query = userType === 'passenger' 
      ? 'SELECT * FROM users WHERE phone = $1'
      : 'SELECT * FROM captains WHERE phone = $1';
    
    const result = await pool.query(query, [phone]);
    
    if (result.rows.length > 0) {
      return result.rows[0];
    }

    // Create new user/captain
    if (userType === 'passenger') {
      const createQuery = `
        INSERT INTO users (phone, name)
        VALUES ($1, $2)
        RETURNING *
      `;
      const newUser = await pool.query(createQuery, [phone, name]);
      return newUser.rows[0];
    } else {
      const createQuery = `
        INSERT INTO captains (phone, name)
        VALUES ($1, $2)
        RETURNING *
      `;
      const newCaptain = await pool.query(createQuery, [phone, name]);
      return newCaptain.rows[0];
    }
  }

  generateToken(userId, userType) {
    return jwt.sign(
      { userId, userType },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRY || '7d' }
    );
  }

  async updateUserLocation(userId, lat, lng) {
    const query = `
      UPDATE captains
      SET current_location = ST_GeographyFromText('SRID=4326;POINT(' || $2 || ' ' || $1 || ')')
      WHERE id = $3
      RETURNING *
    `;
    const result = await pool.query(query, [lat, lng, userId]);
    return result.rows[0];
  }
}

export default new AuthService();
