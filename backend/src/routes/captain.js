import express from 'express';
import { jsonDB } from '../db/connection.js';
import authService from '../services/authService.js';
import rideService from '../services/rideService.js';

const router = express.Router();

// Get captain profile
router.get('/profile', async (req, res) => {
  try {
    const captainId = req.user.userId;

    const captain = jsonDB.findOne('captains', c => c.id === captainId);

    if (!captain) {
      return res.status(404).json({ error: 'Captain not found' });
    }

    res.json(captain);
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

    const updatedCaptain = jsonDB.update('captains', captainId, { status });

    if (!updatedCaptain) {
      return res.status(404).json({ error: 'Captain not found' });
    }

    console.log(`🚗 Captain ${captainId} status updated to ${status}`);
    res.json(updatedCaptain);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get available rides (nearby requests)
router.get('/available-rides', async (req, res) => {
  try {
    const captainId = req.user.userId;

    const captain = jsonDB.findOne('captains', c => c.id === captainId);

    if (!captain) {
      return res.status(404).json({ error: 'Captain not found' });
    }

    // Find nearby ride requests
    const availableRides = jsonDB.get('rides')
      .filter(ride =>
        ride.status === 'REQUESTED' &&
        ride.ride_type === captain.vehicle_type &&
        ride.pickup_location
      )
      .map(ride => {
        const distance = rideService.calculateDistance(
          captain.current_location.lat, captain.current_location.lng,
          ride.pickup_location.lat, ride.pickup_location.lng
        );

        return {
          id: ride.id,
          passenger_id: ride.passenger_id,
          ride_type: ride.ride_type,
          pickup_location: ride.pickup_location,
          pickup_address: ride.pickup_address,
          distance_km: distance
        };
      })
      .filter(ride => ride.distance_km <= 5) // Within 5km
      .sort((a, b) => a.distance_km - b.distance_km)
      .slice(0, 5);

    console.log(`📍 Found ${availableRides.length} available rides for captain ${captainId}`);
    res.json(availableRides);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Accept ride
router.post('/:rideId/accept', async (req, res) => {
  try {
    const rideId = req.params.rideId;
    const captainId = req.user.userId;

    const ride = jsonDB.findOne('rides', r => r.id === rideId && r.status === 'REQUESTED');

    if (!ride) {
      return res.status(400).json({ error: 'Ride not available or already accepted' });
    }

    const updatedRide = await rideService.assignCaptain(rideId, captainId);

    res.json({ message: 'Ride accepted', ride: updatedRide });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Decline ride
router.post('/:rideId/decline', async (req, res) => {
  try {
    console.log(`👎 Captain ${req.user.userId} declined ride ${req.params.rideId}`);
    res.json({ message: 'Ride declined' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
