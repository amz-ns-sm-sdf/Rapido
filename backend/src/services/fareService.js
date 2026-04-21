import { jsonDB } from '../db/connection.js';

class FareService {
  // Hardcoded fare configuration for demo
  getFareConfig(rideType) {
    const configs = {
      bike: { baseFare: 20, perKmRate: 3 },
      auto: { baseFare: 50, perKmRate: 8 },
      cab: { baseFare: 100, perKmRate: 15 }
    };

    return configs[rideType] || configs.bike;
  }

  async calculateFare(rideType, distanceKm, surgeMultiplier = 1.0) {
    const config = this.getFareConfig(rideType);
    const fare = (config.baseFare + (distanceKm * config.perKmRate)) * surgeMultiplier;

    console.log(`💰 Calculated fare for ${rideType}: ₹${Math.ceil(fare)} (${distanceKm}km × ₹${surgeMultiplier}x)`);
    return Math.ceil(fare);
  }

  async applyPromo(rideId, promoCode) {
    const promo = jsonDB.findOne('promo_codes', p =>
      p.code === promoCode &&
      p.is_active &&
      new Date(p.valid_from) <= new Date() &&
      new Date(p.valid_till) >= new Date() &&
      (!p.max_uses || p.current_uses < p.max_uses)
    );

    if (!promo) {
      console.log(`❌ Invalid or expired promo: ${promoCode}`);
      return null;
    }

    // Get current ride fare
    const ride = jsonDB.findOne('rides', r => r.id === rideId);
    if (!ride) {
      console.log(`❌ Ride not found: ${rideId}`);
      return null;
    }

    const currentFare = ride.estimated_fare || 0;
    let discount = 0;

    if (promo.discount_percentage) {
      discount = (currentFare * promo.discount_percentage) / 100;
    } else if (promo.discount_amount) {
      discount = promo.discount_amount;
    }

    // Link promo to ride (store in ride record)
    jsonDB.update('rides', rideId, {
      promo_code: promoCode,
      promo_discount: discount,
      final_fare: currentFare - discount
    });

    // Increment promo usage
    jsonDB.update('promo_codes', promo.id, {
      current_uses: (promo.current_uses || 0) + 1
    });

    console.log(`🎟️ Applied promo ${promoCode}: ₹${discount} discount`);
    return { discount, newFare: currentFare - discount };
  }

  async getSurgeMultiplier(lat, lng, rideType) {
    // Count active rides in 2km radius
    const activeRides = jsonDB.get('rides').filter(ride => {
      const activeStatuses = ['REQUESTED', 'CAPTAIN_ASSIGNED', 'CAPTAIN_ARRIVING', 'RIDE_STARTED'];
      if (!activeStatuses.includes(ride.status) || ride.ride_type !== rideType) {
        return false;
      }

      // Calculate distance from pickup location
      if (!ride.pickup_location) return false;

      const distance = this.calculateDistance(
        lat, lng,
        ride.pickup_location.lat,
        ride.pickup_location.lng
      );

      return distance <= 2; // 2km radius
    }).length;

    // Surge multiplier logic
    let multiplier = 1.0;
    if (activeRides > 10) multiplier = 1.5;
    if (activeRides > 20) multiplier = 2.0;

    console.log(`📈 Surge multiplier: ${multiplier}x (${activeRides} active rides)`);
    return multiplier;
  }

  // Helper function for distance calculation
  calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }
}

export default new FareService();
