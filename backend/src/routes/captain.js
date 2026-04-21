import express from 'express';
import pool from '../db/connection.js';
import authService from '../services/authService.js';

const router = express.Router();

// Get captain profile
router.get('/profile', async (req, res) => {
  try {
    const captainId = req.user.userId;
    
    const query = `SELECT * FROM captains WHERE id = $1`;
    const result = await pool.query(query, [captainId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Captain not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update captain location
router.post('/location', async (req, res) => {
  try {
    const { lat, lng } = req.body;
    const captainId = req.user.userId;

    const captain = await authService.updateUserLocation(captainId, lat, lng);

    res.json({ message: 'Location updated', captain });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Toggle online/offline status
router.post('/status', async (req, res) => {
  try {
    const { status } = req.body; // 'online' or 'offline'
    const captainId = req.user.userId;

    if (!['online', 'offline'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const query = `
      UPDATE captains
      SET status = $1
      WHERE id = $2
      RETURNING *
    `;

    const result = await pool.query(query, [status, captainId]);

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get available rides (nearby requests)
router.get('/available-rides', async (req, res) => {
  try {
    const captainId = req.user.userId;

    // Get captain's current location
    const captainQuery = `
      SELECT current_location, vehicle_type FROM captains WHERE id = $1
    `;
    const captainResult = await pool.query(captainQuery, [captainId]);

    if (captainResult.rows.length === 0) {
      return res.status(404).json({ error: 'Captain not found' });
    }

    const { vehicle_type } = captainResult.rows[0];

    // Find nearby ride requests
    const ridesQuery = `
      SELECT id, passenger_id, ride_type, pickup_location, pickup_address,
        ST_Distance(pickup_location, current_location) / 1000 as distance_km
      FROM rides r
      CROSS JOIN captains c
      WHERE r.status = 'REQUESTED' 
        AND r.ride_type = $1
        AND c.id = $2
      ORDER BY distance_km ASC
      LIMIT 5
    `;

    const ridesResult = await pool.query(ridesQuery, [vehicle_type, captainId]);

    res.json(ridesResult.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Accept ride
router.post('/:rideId/accept', async (req, res) => {
  try {
    const rideId = req.params.rideId;
    const captainId = req.user.userId;

    const query = `
      UPDATE rides
      SET captain_id = $1, status = 'CAPTAIN_ASSIGNED'
      WHERE id = $2 AND status = 'REQUESTED'
      RETURNING *
    `;

    const result = await pool.query(query, [captainId, rideId]);

    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'Ride not available or already accepted' });
    }

    res.json({ message: 'Ride accepted', ride: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Decline ride
router.post('/:rideId/decline', async (req, res) => {
  try {
    res.json({ message: 'Ride declined' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
