import { jsonDB } from '../db/connection.js';
import { io } from '../index.js';

// Haversine distance calculation
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

class RideService {
  // Add this method to the class
  calculateDistance(lat1, lng1, lat2, lng2) {
    return calculateDistance(lat1, lng1, lat2, lng2);
  }
  async bookRide(passengerId, rideData) {
    const { rideType, pickupLat, pickupLng, dropoffLat, dropoffLng, pickupAddr, dropoffAddr, estimatedFare = 0 } = rideData;

    const ride = {
      passenger_id: passengerId,
      ride_type: rideType,
      status: 'REQUESTED',
      pickup_location: { lat: parseFloat(pickupLat), lng: parseFloat(pickupLng) },
      dropoff_location: { lat: parseFloat(dropoffLat), lng: parseFloat(dropoffLng) },
      pickup_address: pickupAddr,
      dropoff_address: dropoffAddr,
      estimated_fare: estimatedFare,
      payment_mode: 'wallet'
    };

    const createdRide = jsonDB.insert('rides', ride);
    console.log(`🚗 Ride booked: ${createdRide.id} by passenger ${passengerId}`);

    // Emit ride request to captains
    if (io) {
      io.to('captains').emit('ride:new-request', {
        rideId: createdRide.id,
        pickup: createdRide.pickup_location,
        dropoff: createdRide.dropoff_location,
        fare: estimatedFare,
        type: rideType
      });
    }

    return createdRide;
  }

  async findNearestCaptains(lat, lng, rideType, radiusKm = 5) {
    const captains = jsonDB.get('captains');

    const nearbyCaptains = captains
      .filter(captain =>
        captain.status === 'online' &&
        captain.vehicle_type === rideType &&
        captain.current_location
      )
      .map(captain => {
        const distance = calculateDistance(
          lat, lng,
          captain.current_location.lat,
          captain.current_location.lng
        );

        return {
          ...captain,
          distance_km: distance
        };
      })
      .filter(captain => captain.distance_km <= radiusKm)
      .sort((a, b) => a.distance_km - b.distance_km)
      .slice(0, 10);

    console.log(`👥 Found ${nearbyCaptains.length} nearby ${rideType} captains`);
    return nearbyCaptains;
  }

  async assignCaptain(rideId, captainId) {
    const updatedRide = jsonDB.update('rides', rideId, {
      captain_id: captainId,
      status: 'CAPTAIN_ASSIGNED',
      assigned_at: new Date().toISOString()
    });

    if (updatedRide && io) {
      // Notify passenger
      io.to(`ride:${rideId}`).emit('ride:captain-assigned', {
        rideId,
        captainId,
        status: 'CAPTAIN_ASSIGNED'
      });

      // Notify captain
      io.to(`captain:${captainId}`).emit('ride:assigned', {
        rideId,
        passenger: updatedRide.passenger_id,
        pickup: updatedRide.pickup_location,
        dropoff: updatedRide.dropoff_location
      });
    }

    console.log(`✅ Captain ${captainId} assigned to ride ${rideId}`);
    return updatedRide;
  }

  async getRideStatus(rideId) {
    const ride = jsonDB.findOne('rides', r => r.id === rideId);

    if (!ride) return null;

    // Get passenger and captain details
    const passenger = jsonDB.findOne('users', u => u.id === ride.passenger_id);
    const captain = ride.captain_id ? jsonDB.findOne('captains', c => c.id === ride.captain_id) : null;

    return {
      ...ride,
      passenger_name: passenger?.name,
      passenger_phone: passenger?.phone,
      captain_name: captain?.name,
      captain_phone: captain?.phone,
      captain_location: captain?.current_location
    };
  }

  async updateRideStatus(rideId, newStatus) {
    const updates = { status: newStatus };

    if (newStatus === 'RIDE_STARTED') {
      updates.started_at = new Date().toISOString();
    } else if (newStatus === 'RIDE_COMPLETED') {
      updates.completed_at = new Date().toISOString();
    }

    const updatedRide = jsonDB.update('rides', rideId, updates);

    if (updatedRide && io) {
      io.to(`ride:${rideId}`).emit('ride:status-update', {
        rideId,
        status: newStatus,
        timestamp: new Date().toISOString()
      });
    }

    console.log(`🔄 Ride ${rideId} status updated to ${newStatus}`);
    return updatedRide;
  }

  async cancelRide(rideId, reason) {
    const ride = jsonDB.findOne('rides', r => r.id === rideId);

    if (!ride || ['RIDE_STARTED', 'RIDE_COMPLETED'].includes(ride.status)) {
      return null;
    }

    const updatedRide = jsonDB.update('rides', rideId, {
      status: 'CANCELLED',
      cancelled_at: new Date().toISOString(),
      cancel_reason: reason
    });

    if (updatedRide && io) {
      io.to(`ride:${rideId}`).emit('ride:cancelled', {
        rideId,
        reason
      });
    }

    console.log(`❌ Ride ${rideId} cancelled: ${reason}`);
    return updatedRide;
  }

  async getRideHistory(userId, userType = 'passenger', limit = 20, offset = 0) {
    const field = userType === 'passenger' ? 'passenger_id' : 'captain_id';

    const rides = jsonDB.query('rides', {
      where: ride => ride[field] === userId,
      orderBy: 'created_at',
      order: 'desc',
      limit,
      offset
    });

    console.log(`📚 Retrieved ${rides.length} rides for ${userType} ${userId}`);
    return rides;
  }
}

export default new RideService();
