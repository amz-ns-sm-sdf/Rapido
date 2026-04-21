import express from 'express';
import { jsonDB } from '../db/connection.js';

const router = express.Router();

// Dashboard stats
router.get('/stats', (req, res) => {
  const users = jsonDB.get('users');
  const captains = jsonDB.get('captains');
  const rides = jsonDB.get('rides');
  const payments = jsonDB.get('payments');

  const completedRides = rides.filter(r => r.status === 'RIDE_COMPLETED');
  const activeRides = rides.filter(r => ['REQUESTED', 'CAPTAIN_ASSIGNED', 'CAPTAIN_ARRIVING', 'RIDE_STARTED'].includes(r.status));
  const onlineCaptains = captains.filter(c => c.status === 'online');
  const totalRevenue = completedRides.reduce((sum, r) => sum + (r.estimated_fare || 0), 0);

  res.json({
    totalUsers: users.length,
    totalCaptains: captains.length,
    onlineCaptains: onlineCaptains.length,
    totalRides: rides.length,
    activeRides: activeRides.length,
    completedRides: completedRides.length,
    totalRevenue: Math.round(totalRevenue),
    cancelledRides: rides.filter(r => r.status === 'CANCELLED').length
  });
});

// All users
router.get('/users', (req, res) => {
  const users = jsonDB.get('users');
  const rides = jsonDB.get('rides');

  const enriched = users.map(u => ({
    ...u,
    ride_count: rides.filter(r => r.passenger_id === u.id).length,
    last_ride: rides.filter(r => r.passenger_id === u.id).sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0]?.created_at || null
  }));

  res.json(enriched);
});

// All captains
router.get('/captains', (req, res) => {
  const captains = jsonDB.get('captains');
  const rides = jsonDB.get('rides');

  const enriched = captains.map(c => ({
    ...c,
    ride_count: rides.filter(r => r.captain_id === c.id).length,
    earnings: rides.filter(r => r.captain_id === c.id && r.status === 'RIDE_COMPLETED').reduce((sum, r) => sum + (r.estimated_fare || 0) * 0.8, 0)
  }));

  res.json(enriched);
});

// All rides with details
router.get('/rides', (req, res) => {
  const rides = jsonDB.get('rides');
  const users = jsonDB.get('users');
  const captains = jsonDB.get('captains');

  const enriched = rides.map(r => {
    const passenger = users.find(u => u.id === r.passenger_id);
    const captain = captains.find(c => c.id === r.captain_id);
    return {
      ...r,
      passenger_name: passenger?.name || 'Unknown',
      passenger_phone: passenger?.phone || '',
      captain_name: captain?.name || 'Unassigned',
      captain_phone: captain?.phone || ''
    };
  }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  res.json(enriched);
});

// Revenue analytics (last 7 days)
router.get('/analytics', (req, res) => {
  const rides = jsonDB.get('rides');

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();

  const weekly = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - i));
    const dateStr = date.toISOString().split('T')[0];

    const dayRides = rides.filter(r => r.created_at?.startsWith(dateStr) && r.status === 'RIDE_COMPLETED');
    const revenue = dayRides.reduce((sum, r) => sum + (r.estimated_fare || 0), 0);

    return {
      name: days[date.getDay()],
      date: dateStr,
      rides: dayRides.length,
      revenue: Math.round(revenue)
    };
  });

  const rideTypeBreakdown = ['bike', 'auto', 'cab'].map(type => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    value: rides.filter(r => r.ride_type === type).length
  }));

  res.json({ weekly, rideTypeBreakdown });
});

// Update user status
router.patch('/users/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const updated = jsonDB.update('users', id, updates);
  if (!updated) return res.status(404).json({ error: 'User not found' });
  res.json(updated);
});

// Update captain status / verification
router.patch('/captains/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const updated = jsonDB.update('captains', id, updates);
  if (!updated) return res.status(404).json({ error: 'Captain not found' });
  res.json(updated);
});

export default router;
