import pool from '../db/connection.js';
import { io } from '../index.js';

class RideService {
  async bookRide(passengerId, rideData) {
    const { rideType, pickupLat, pickupLng, dropoffLat, dropoffLng, pickupAddr, dropoffAddr } = rideData;
    
    const query = `
      INSERT INTO rides (
        passenger_id, ride_type, status,
        pickup_location, dropoff_location,
        pickup_address, dropoff_address,
        estimated_fare, payment_mode
      )
      VALUES ($1, $2, 'REQUESTED',
        ST_GeographyFromText('SRID=4326;POINT(' || $4 || ' ' || $3 || ')'),
        ST_GeographyFromText('SRID=4326;POINT(' || $6 || ' ' || $5 || ')'),
        $7, $8, $9, $10)
      RETURNING *
    `;

    const result = await pool.query(query, [
      passengerId, rideType, pickupLat, pickupLng, dropoffLat, dropoffLng,
      pickupAddr, dropoffAddr, 0, 'wallet'
    ]);

    return result.rows[0];
  }

  async findNearestCaptains(lat, lng, rideType, radiusKm = 5) {
    const query = `
      SELECT id, phone, name, vehicle_type, rating, current_location,
        ST_Distance(
          current_location,
          ST_GeographyFromText('SRID=4326;POINT(' || $2 || ' ' || $1 || ')')
        ) / 1000 as distance_km
      FROM captains
      WHERE status = 'online' 
        AND vehicle_type = $3
        AND ST_DWithin(
          current_location,
          ST_GeographyFromText('SRID=4326;POINT(' || $2 || ' ' || $1 || ')'),
          $4 * 1000
        )
      ORDER BY distance_km ASC
      LIMIT 10
    `;

    const result = await pool.query(query, [lat, lng, rideType, radiusKm]);
    return result.rows;
  }

  async assignCaptain(rideId, captainId) {
    const query = `
      UPDATE rides
      SET captain_id = $1, status = 'CAPTAIN_ASSIGNED'
      WHERE id = $2
      RETURNING *
    `;

    const result = await pool.query(query, [captainId, rideId]);
    return result.rows[0];
  }

  async getRideStatus(rideId) {
    const query = `
      SELECT r.*, u.name as passenger_name, u.phone as passenger_phone,
             c.name as captain_name, c.phone as captain_phone, c.current_location
      FROM rides r
      LEFT JOIN users u ON r.passenger_id = u.id
      LEFT JOIN captains c ON r.captain_id = c.id
      WHERE r.id = $1
    `;

    const result = await pool.query(query, [rideId]);
    return result.rows[0];
  }

  async updateRideStatus(rideId, newStatus) {
    let updateQuery = `UPDATE rides SET status = $1`;
    const params = [newStatus, rideId];

    if (newStatus === 'RIDE_STARTED') {
      updateQuery += `, started_at = CURRENT_TIMESTAMP`;
    } else if (newStatus === 'RIDE_COMPLETED') {
      updateQuery += `, completed_at = CURRENT_TIMESTAMP`;
    }

    updateQuery += ` WHERE id = $2 RETURNING *`;

    const result = await pool.query(updateQuery, params);
    return result.rows[0];
  }

  async cancelRide(rideId, reason) {
    const query = `
      UPDATE rides
      SET status = 'CANCELLED'
      WHERE id = $1 AND status NOT IN ('RIDE_STARTED', 'RIDE_COMPLETED')
      RETURNING *
    `;

    const result = await pool.query(query, [rideId]);
    return result.rows[0];
  }

  async getRideHistory(userId, userType = 'passenger', limit = 20, offset = 0) {
    let query;
    if (userType === 'passenger') {
      query = `
        SELECT * FROM rides
        WHERE passenger_id = $1
        ORDER BY created_at DESC
        LIMIT $2 OFFSET $3
      `;
    } else {
      query = `
        SELECT * FROM rides
        WHERE captain_id = $1
        ORDER BY created_at DESC
        LIMIT $2 OFFSET $3
      `;
    }

    const result = await pool.query(query, [userId, limit, offset]);
    return result.rows;
  }
}

export default new RideService();
