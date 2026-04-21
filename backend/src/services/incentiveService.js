import { jsonDB } from '../db/connection.js';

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
    // Count completed rides today
    const today = new Date().toISOString().split('T')[0];
    const completedRides = jsonDB.get('rides').filter(ride =>
      ride.captain_id === captainId &&
      ride.status === 'RIDE_COMPLETED' &&
      ride.completed_at &&
      ride.completed_at.startsWith(today)
    );

    if (completedRides.length >= 5) {
      // Check if already credited today
      const existingBonus = jsonDB.findOne('incentives', i =>
        i.captain_id === captainId &&
        i.type === 'rain' &&
        i.earned_at &&
        i.earned_at.startsWith(today)
      );

      if (!existingBonus) {
        const incentive = {
          captain_id: captainId,
          type: 'rain',
          amount: 100,
          description: 'Rain bonus - 5 rides completed',
          earned_at: new Date().toISOString(),
          claimed: false
        };

        jsonDB.insert('incentives', incentive);
        console.log(`🌧️ Rain bonus credited to captain ${captainId}: ₹100`);
      }
    }
  }

  async checkLongPickupBonus(captainId) {
    // Check current ride for long pickup distance
    const currentRide = jsonDB.findOne('rides', ride =>
      ride.captain_id === captainId &&
      ride.status === 'RIDE_STARTED'
    );

    if (currentRide && currentRide.pickup_location && currentRide.captain_location) {
      // Calculate distance from captain to pickup
      const distance = this.calculateDistance(
        currentRide.captain_location.lat, currentRide.captain_location.lng,
        currentRide.pickup_location.lat, currentRide.pickup_location.lng
      );

      if (distance > 2) {
        const incentive = {
          captain_id: captainId,
          type: 'long_pickup',
          amount: 50,
          description: 'Long pickup bonus',
          earned_at: new Date().toISOString(),
          claimed: false
        };

        jsonDB.insert('incentives', incentive);
        console.log(`📍 Long pickup bonus credited to captain ${captainId}: ₹50`);
      }
    }
  }

  async checkDailyBonus(captainId, date) {
    const completedRides = jsonDB.get('rides').filter(ride =>
      ride.captain_id === captainId &&
      ride.status === 'RIDE_COMPLETED' &&
      ride.completed_at &&
      ride.completed_at.startsWith(date)
    );

    const rideCount = completedRides.length;
    let bonus = 0;

    if (rideCount >= 20) bonus = 500;
    else if (rideCount >= 15) bonus = 300;
    else if (rideCount >= 10) bonus = 200;

    if (bonus > 0) {
      // Check if already credited
      const existingBonus = jsonDB.findOne('incentives', i =>
        i.captain_id === captainId &&
        i.type === 'daily' &&
        i.earned_at &&
        i.earned_at.startsWith(date)
      );

      if (!existingBonus) {
        const incentive = {
          captain_id: captainId,
          type: 'daily',
          amount: bonus,
          description: `Daily bonus - ${rideCount} rides`,
          earned_at: new Date().toISOString(),
          claimed: false
        };

        jsonDB.insert('incentives', incentive);
        console.log(`📅 Daily bonus credited to captain ${captainId}: ₹${bonus}`);
      }
    }
  }

  async getIncentives(captainId) {
    const incentives = jsonDB.query('incentives', {
      where: i => i.captain_id === captainId,
      orderBy: 'earned_at',
      order: 'desc'
    });

    console.log(`🎁 Retrieved ${incentives.length} incentives for captain ${captainId}`);
    return incentives;
  }

  async claimIncentive(incentiveId) {
    const incentive = jsonDB.findOne('incentives', i => i.id === incentiveId);

    if (!incentive || incentive.claimed) {
      return null;
    }

    // Mark as claimed
    const updatedIncentive = jsonDB.update('incentives', incentiveId, {
      claimed: true,
      claimed_at: new Date().toISOString()
    });

    if (updatedIncentive) {
      // Credit to captain's wallet
      const captain = jsonDB.findOne('captains', c => c.id === incentive.captain_id);
      if (captain) {
        const newBalance = (captain.wallet_balance || 0) + incentive.amount;
        jsonDB.update('captains', incentive.captain_id, { wallet_balance: newBalance });
        console.log(`💰 Incentive claimed: ₹${incentive.amount} added to captain ${incentive.captain_id}'s wallet`);
      }
    }

    return updatedIncentive;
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

export default new IncentiveService();
