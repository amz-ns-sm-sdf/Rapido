import pool from '../db/connection.js';

class FareService {
  async calculateFare(rideType, distanceKm, surgeMultiplier = 1.0) {
    const query = `
      SELECT base_fare, per_km_rate
      FROM fare_config
      WHERE ride_type = $1 AND is_active = TRUE
    `;

    const result = await pool.query(query, [rideType]);
    
    if (result.rows.length === 0) {
      throw new Error(`No fare config for ride type: ${rideType}`);
    }

    const { base_fare, per_km_rate } = result.rows[0];
    const baseFare = parseFloat(base_fare);
    const perKmRate = parseFloat(per_km_rate);

    const fare = (baseFare + (distanceKm * perKmRate)) * surgeMultiplier;
    return Math.ceil(fare);
  }

  async applyPromo(rideId, promoCode) {
    const query = `
      SELECT id, discount_percentage, discount_amount, max_uses, current_uses
      FROM promo_codes
      WHERE code = $1 AND is_active = TRUE
        AND valid_from <= CURRENT_TIMESTAMP
        AND valid_till >= CURRENT_TIMESTAMP
        AND current_uses < max_uses
    `;

    const result = await pool.query(query, [promoCode]);
    
    if (result.rows.length === 0) {
      return null;
    }

    const promo = result.rows[0];
    
    // Get current ride fare
    const rideQuery = `SELECT estimated_fare FROM rides WHERE id = $1`;
    const rideResult = await pool.query(rideQuery, [rideId]);
    const currentFare = parseFloat(rideResult.rows[0].estimated_fare);

    let discount = 0;
    if (promo.discount_percentage) {
      discount = (currentFare * parseFloat(promo.discount_percentage)) / 100;
    } else if (promo.discount_amount) {
      discount = parseFloat(promo.discount_amount);
    }

    // Link promo to ride
    const linkQuery = `
      INSERT INTO ride_promos (ride_id, promo_id, discount_applied)
      VALUES ($1, $2, $3)
    `;
    await pool.query(linkQuery, [rideId, promo.id, discount]);

    // Increment promo usage
    const updateQuery = `
      UPDATE promo_codes
      SET current_uses = current_uses + 1
      WHERE id = $1
    `;
    await pool.query(updateQuery, [promo.id]);

    return { discount, newFare: currentFare - discount };
  }

  async getSurgeMultiplier(lat, lng, rideType) {
    // Simple surge logic: count active rides in zone
    const query = `
      SELECT COUNT(*) as active_rides
      FROM rides
      WHERE status IN ('REQUESTED', 'CAPTAIN_ASSIGNED', 'CAPTAIN_ARRIVING', 'RIDE_STARTED')
        AND ride_type = $1
        AND ST_DWithin(
          pickup_location,
          ST_GeographyFromText('SRID=4326;POINT(' || $2 || ' ' || $3 || ')'),
          2000
        )
    `;

    const result = await pool.query(query, [rideType, lng, lat]);
    const activeRides = parseInt(result.rows[0].active_rides);

    // Surge multiplier logic
    let multiplier = 1.0;
    if (activeRides > 10) multiplier = 1.5;
    if (activeRides > 20) multiplier = 2.0;

    return multiplier;
  }
}

export default new FareService();
