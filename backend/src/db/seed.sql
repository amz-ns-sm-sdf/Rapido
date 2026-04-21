-- Seed data for testing

-- Insert test users (passengers)
INSERT INTO users (id, phone, name, email, wallet_balance, created_at) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', '9876543210', 'Arjun Singh', 'arjun@example.com', 500.00, NOW()),
  ('550e8400-e29b-41d4-a716-446655440002', '9123456789', 'Priya Sharma', 'priya@example.com', 750.00, NOW());

-- Insert test captains
INSERT INTO captains (id, phone, name, vehicle_type, vehicle_number, status, rating, wallet_balance, created_at) VALUES
  ('550e8400-e29b-41d4-a716-446655440011', '9876543211', 'Rajesh Kumar', 'bike', 'KA07AB1234', 'online', 4.8, 2000.00, NOW()),
  ('550e8400-e29b-41d4-a716-446655440012', '9123456780', 'Amit Patel', 'auto', 'KA07CD5678', 'online', 4.6, 1500.00, NOW()),
  ('550e8400-e29b-41d4-a716-446655440013', '9987654322', 'Deepak Mishra', 'cab', 'KA07EF9012', 'offline', 4.9, 3000.00, NOW());

-- Insert fare configuration
INSERT INTO fare_config (ride_type, base_fare, per_km_rate, surge_multiplier, is_active) VALUES
  ('bike_taxi', 20, 3, 1.0, TRUE),
  ('auto', 50, 8, 1.0, TRUE),
  ('cab', 100, 15, 1.0, TRUE);

-- Insert sample rides
INSERT INTO rides (id, passenger_id, captain_id, ride_type, status, pickup_location, dropoff_location, pickup_address, dropoff_address, distance_km, estimated_fare, final_fare, pin_code, created_at, updated_at) VALUES
  ('650e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440011', 'bike_taxi', 'RIDE_COMPLETED', 
   ST_GeographyFromText('SRID=4326;POINT(77.5946 12.9716)'), ST_GeographyFromText('SRID=4326;POINT(77.6056 12.9816)'), 
   'Koramangala, Bangalore', 'Indiranagar, Bangalore', 8.5, 75.50, 75.50, '1234', NOW(), NOW());

-- Insert promo codes
INSERT INTO promo_codes (code, discount_percentage, valid_from, valid_till, max_uses, is_active) VALUES
  ('WELCOME100', 10.0, NOW(), NOW() + INTERVAL '90 days', 1000, TRUE),
  ('SAVE50', 15.0, NOW(), NOW() + INTERVAL '30 days', 500, TRUE);

-- Insert incentives
INSERT INTO incentives (captain_id, type, amount, description, earned_at) VALUES
  ('550e8400-e29b-41d4-a716-446655440011', 'daily', 200, '10 rides completed', NOW()),
  ('550e8400-e29b-41d4-a716-446655440012', 'rain', 100, 'Bonus during heavy rain', NOW());

COMMIT;
