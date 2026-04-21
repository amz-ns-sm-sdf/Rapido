import pool from '../db/connection.js';

class IncentiveService {
  async checkAndCreditIncentives(captainId) {
    const today = new Date().toISOString().split('T')[0];
    
    // Check rain bonus
    await this.checkRainBonus(captainId);
    
    // Check long pickup bonus
    await this.checkLongPickupBonus(captainId);
    
    // Check daily bonus
    await this.checkDailyBonus(captainId, today);
  }

  async checkRainBonus(captainId) {
    // If it's raining and captain completed 5 rides today
    const query = `
      SELECT COUNT(*) as ride_count FROM rides
      WHERE captain_id = $1
        AND status = 'RIDE_COMPLETED'
        AND DATE(completed_at) = CURRENT_DATE
    `;

    const result = await pool.query(query, [captainId]);
    
    if (result.rows[0].ride_count >= 5) {
      // Check if already credited today
      const checkQuery = `
        SELECT id FROM incentives
        WHERE captain_id = $1 AND type = 'rain'
        AND DATE(earned_at) = CURRENT_DATE
      `;
      const checkResult = await pool.query(checkQuery, [captainId]);
      
      if (checkResult.rows.length === 0) {
        const insertQuery = `
          INSERT INTO incentives (captain_id, type, amount, description)
          VALUES ($1, 'rain', 100, 'Rain bonus - 5 rides completed')
        `;
        await pool.query(insertQuery, [captainId]);
      }
    }
  }

  async checkLongPickupBonus(captainId) {
    // Bonus if captain travelled > 2km to pickup
    const query = `
      SELECT id, ST_Distance(current_location, pickup_location) / 1000 as distance_km
      FROM rides
      WHERE captain_id = $1 AND status = 'RIDE_STARTED'
      LIMIT 1
    `;

    const result = await pool.query(query, [captainId]);
    
    if (result.rows.length > 0 && result.rows[0].distance_km > 2) {
      const insertQuery = `
        INSERT INTO incentives (captain_id, type, amount, description)
        VALUES ($1, 'long_pickup', 50, 'Long pickup bonus')
      `;
      await pool.query(insertQuery, [captainId]);
    }
  }

  async checkDailyBonus(captainId, date) {
    const query = `
      SELECT COUNT(*) as ride_count FROM rides
      WHERE captain_id = $1
        AND status = 'RIDE_COMPLETED'
        AND DATE(completed_at) = $2
    `;

    const result = await pool.query(query, [captainId, date]);
    const rideCount = result.rows[0].ride_count;

    let bonus = 0;
    if (rideCount >= 20) bonus = 500;
    else if (rideCount >= 15) bonus = 300;
    else if (rideCount >= 10) bonus = 200;

    if (bonus > 0) {
      const insertQuery = `
        INSERT INTO incentives (captain_id, type, amount, description)
        VALUES ($1, 'daily', $2, $3)
        ON CONFLICT DO NOTHING
      `;
      await pool.query(insertQuery, [captainId, bonus, `Daily bonus - ${rideCount} rides`]);
    }
  }

  async getIncentives(captainId) {
    const query = `
      SELECT * FROM incentives
      WHERE captain_id = $1
      ORDER BY earned_at DESC
    `;

    const result = await pool.query(query, [captainId]);
    return result.rows;
  }

  async claimIncentive(incentiveId) {
    const query = `
      UPDATE incentives
      SET claimed_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;

    const result = await pool.query(query, [incentiveId]);
    
    if (result.rows.length > 0) {
      const incentive = result.rows[0];
      // Credit to captain's wallet
      await pool.query(
        `UPDATE captains SET wallet_balance = wallet_balance + $1 WHERE id = $2`,
        [incentive.amount, incentive.captain_id]
      );
    }

    return result.rows[0];
  }
}

export default new IncentiveService();
