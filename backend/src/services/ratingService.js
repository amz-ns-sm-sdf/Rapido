import pool from '../db/connection.js';

class RatingService {
  async createRating(rideId, fromId, toId, rating, review = '') {
    const query = `
      INSERT INTO ratings (ride_id, from_id, to_id, rating, review)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const result = await pool.query(query, [rideId, fromId, toId, rating, review]);
    
    // Update user/captain average rating
    await this.updateAverageRating(toId);
    
    return result.rows[0];
  }

  async updateAverageRating(userId) {
    // Check if captain or user
    const captainCheck = await pool.query(
      'SELECT id FROM captains WHERE id = $1',
      [userId]
    );

    if (captainCheck.rows.length > 0) {
      const avgQuery = `
        UPDATE captains
        SET rating = (
          SELECT AVG(rating)::NUMERIC(3,2) FROM ratings WHERE to_id = $1
        )
        WHERE id = $1
      `;
      await pool.query(avgQuery, [userId]);
    }
  }

  async getRideRating(rideId) {
    const query = `
      SELECT * FROM ratings WHERE ride_id = $1
    `;
    const result = await pool.query(query, [rideId]);
    return result.rows;
  }

  async getUserRatings(userId, limit = 50) {
    const query = `
      SELECT r.*, ride_id FROM ratings
      WHERE to_id = $1
      ORDER BY created_at DESC
      LIMIT $2
    `;
    const result = await pool.query(query, [userId, limit]);
    return result.rows;
  }
}

export default new RatingService();
