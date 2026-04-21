import express from 'express';
import ratingService from '../services/ratingService.js';

const router = express.Router();

// Create rating
router.post('/', async (req, res) => {
  try {
    const { rideId, toId, rating, review } = req.body;
    const fromId = req.user.userId;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const ratingRecord = await ratingService.createRating(rideId, fromId, toId, rating, review);

    res.json({ message: 'Rating submitted', rating: ratingRecord });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get ride ratings
router.get('/ride/:rideId', async (req, res) => {
  try {
    const ratings = await ratingService.getRideRating(req.params.rideId);

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user ratings
router.get('/user/:userId', async (req, res) => {
  try {
    const { limit = 50 } = req.query;

    const ratings = await ratingService.getUserRatings(req.params.userId, limit);

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
