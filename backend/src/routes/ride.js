import express from 'express';
import rideService from '../services/rideService.js';
import fareService from '../services/fareService.js';

const router = express.Router();

// Book a ride
router.post('/book', async (req, res) => {
  try {
    const { rideType, pickupLat, pickupLng, dropoffLat, dropoffLng, pickupAddr, dropoffAddr, distanceKm } = req.body;
    const passengerId = req.user.userId;

    // Calculate fare
    const surgeMultiplier = await fareService.getSurgeMultiplier(pickupLat, pickupLng, rideType);
    const fare = await fareService.calculateFare(rideType, distanceKm, surgeMultiplier);

    // Book ride
    const rideData = {
      rideType,
      pickupLat,
      pickupLng,
      dropoffLat,
      dropoffLng,
      pickupAddr,
      dropoffAddr
    };

    const ride = await rideService.bookRide(passengerId, rideData);

    // Update estimated fare
    const rideUpdateQuery = `UPDATE rides SET estimated_fare = $1, distance_km = $2 WHERE id = $3`;
    // In production, use pool.query here

    res.json({
      rideId: ride.id,
      estimatedFare: fare,
      surgeMultiplier,
      status: 'REQUESTED'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get ride status
router.get('/:rideId', async (req, res) => {
  try {
    const ride = await rideService.getRideStatus(req.params.rideId);

    if (!ride) {
      return res.status(404).json({ error: 'Ride not found' });
    }

    res.json(ride);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update ride status
router.patch('/:rideId/status', async (req, res) => {
  try {
    const { status } = req.body;

    const ride = await rideService.updateRideStatus(req.params.rideId, status);

    if (!ride) {
      return res.status(404).json({ error: 'Ride not found' });
    }

    res.json(ride);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cancel ride
router.post('/:rideId/cancel', async (req, res) => {
  try {
    const { reason } = req.body;

    const ride = await rideService.cancelRide(req.params.rideId, reason);

    if (!ride) {
      return res.status(400).json({ error: 'Cannot cancel ride in current state' });
    }

    res.json({ message: 'Ride cancelled', ride });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get ride history
router.get('/history/:userId', async (req, res) => {
  try {
    const { limit = 20, offset = 0 } = req.query;
    const userType = req.user.userType;

    const rides = await rideService.getRideHistory(req.params.userId, userType, limit, offset);

    res.json(rides);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
