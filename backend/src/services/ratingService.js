import { jsonDB } from '../db/connection.js';

class RatingService {
  async createRating(rideId, fromId, toId, rating, review = '') {
    const ratingRecord = {
      ride_id: rideId,
      from_id: fromId,
      to_id: toId,
      rating: parseInt(rating),
      review: review
    };

    const createdRating = jsonDB.insert('ratings', ratingRecord);

    // Update user/captain average rating
    await this.updateAverageRating(toId);

    console.log(`⭐ Rating created: ${rating} stars for ride ${rideId}`);
    return createdRating;
  }

  async updateAverageRating(userId) {
    // Check if captain
    const captain = jsonDB.findOne('captains', c => c.id === userId);

    if (captain) {
      // Calculate average rating
      const ratings = jsonDB.get('ratings').filter(r => r.to_id === userId);
      const avgRating = ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
        : 5.0;

      jsonDB.update('captains', userId, {
        rating: Math.round(avgRating * 100) / 100 // Round to 2 decimal places
      });

      console.log(`📊 Updated captain ${userId} average rating: ${avgRating.toFixed(2)}`);
    }
  }

  async getRideRating(rideId) {
    const ratings = jsonDB.get('ratings').filter(r => r.ride_id === rideId);
    console.log(`📝 Retrieved ${ratings.length} ratings for ride ${rideId}`);
    return ratings;
  }

  async getUserRatings(userId, limit = 50) {
    const ratings = jsonDB.query('ratings', {
      where: r => r.to_id === userId,
      orderBy: 'created_at',
      order: 'desc',
      limit
    });

    console.log(`📊 Retrieved ${ratings.length} ratings for user ${userId}`);
    return ratings;
  }
}

export default new RatingService();
