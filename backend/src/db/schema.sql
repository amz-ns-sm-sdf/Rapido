-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users (Passengers) table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  phone VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE,
  wallet_balance DECIMAL(10, 2) DEFAULT 0,
  profile_image_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE
);

-- Saved addresses for users
CREATE TABLE IF NOT EXISTS user_addresses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  label VARCHAR(50), -- 'home', 'work', 'other'
  address TEXT NOT NULL,
  coordinates GEOGRAPHY(POINT, 4326) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Captains table
CREATE TABLE IF NOT EXISTS captains (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  phone VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE,
  vehicle_type VARCHAR(50), -- 'bike', 'auto', 'cab'
  vehicle_number VARCHAR(50) UNIQUE,
  vehicle_image_url TEXT,
  documents_verified BOOLEAN DEFAULT FALSE,
  helmet_available BOOLEAN DEFAULT FALSE,
  status VARCHAR(20) DEFAULT 'offline', -- 'offline', 'online', 'on_ride'
  current_location GEOGRAPHY(POINT, 4326),
  rating DECIMAL(3, 2) DEFAULT 5.0,
  total_rides INT DEFAULT 0,
  wallet_balance DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE
);

-- Captain documents
CREATE TABLE IF NOT EXISTS captain_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  captain_id UUID NOT NULL REFERENCES captains(id) ON DELETE CASCADE,
  document_type VARCHAR(50), -- 'license', 'aadhar', 'insurance'
  document_url TEXT NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  expires_at DATE,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ride types and fare configuration
CREATE TABLE IF NOT EXISTS fare_config (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ride_type VARCHAR(50) UNIQUE, -- 'bike_taxi', 'auto', 'cab'
  base_fare DECIMAL(10, 2),
  per_km_rate DECIMAL(10, 2),
  surge_multiplier DECIMAL(3, 2) DEFAULT 1.0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rides
CREATE TABLE IF NOT EXISTS rides (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  passenger_id UUID NOT NULL REFERENCES users(id),
  captain_id UUID REFERENCES captains(id),
  ride_type VARCHAR(50), -- 'bike_taxi', 'auto', 'cab'
  status VARCHAR(50) DEFAULT 'REQUESTED', -- REQUESTED, CAPTAIN_ASSIGNED, CAPTAIN_ARRIVING, RIDE_STARTED, RIDE_COMPLETED, PAYMENT_PROCESSED, RATED, CANCELLED
  pickup_location GEOGRAPHY(POINT, 4326) NOT NULL,
  dropoff_location GEOGRAPHY(POINT, 4326) NOT NULL,
  pickup_address TEXT,
  dropoff_address TEXT,
  distance_km DECIMAL(10, 2),
  estimated_fare DECIMAL(10, 2),
  final_fare DECIMAL(10, 2),
  payment_mode VARCHAR(50), -- 'wallet', 'card', 'cash'
  pin_code VARCHAR(10),
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Promo codes
CREATE TABLE IF NOT EXISTS promo_codes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(50) UNIQUE NOT NULL,
  discount_percentage DECIMAL(5, 2),
  discount_amount DECIMAL(10, 2),
  max_uses INT,
  current_uses INT DEFAULT 0,
  valid_from TIMESTAMP,
  valid_till TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ride promo mapping
CREATE TABLE IF NOT EXISTS ride_promos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ride_id UUID NOT NULL REFERENCES rides(id) ON DELETE CASCADE,
  promo_id UUID NOT NULL REFERENCES promo_codes(id),
  discount_applied DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ride_id UUID NOT NULL REFERENCES rides(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  payment_mode VARCHAR(50), -- 'wallet', 'card', 'cash'
  razorpay_order_id VARCHAR(100),
  razorpay_payment_id VARCHAR(100),
  razorpay_signature VARCHAR(100),
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'completed', 'failed', 'refunded'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ratings and reviews
CREATE TABLE IF NOT EXISTS ratings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ride_id UUID NOT NULL REFERENCES rides(id) ON DELETE CASCADE,
  from_id UUID NOT NULL REFERENCES users(id), -- passenger or captain who rated
  to_id UUID NOT NULL REFERENCES users(id), -- passenger or captain who was rated
  rating INT CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Incentives for captains
CREATE TABLE IF NOT EXISTS incentives (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  captain_id UUID NOT NULL REFERENCES captains(id) ON DELETE CASCADE,
  type VARCHAR(50), -- 'rain', 'long_pickup', 'daily', 'weekly'
  amount DECIMAL(10, 2) NOT NULL,
  description TEXT,
  earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  claimed_at TIMESTAMP
);

-- SOS reports
CREATE TABLE IF NOT EXISTS sos_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ride_id UUID NOT NULL REFERENCES rides(id) ON DELETE CASCADE,
  initiator_id UUID NOT NULL REFERENCES users(id),
  location GEOGRAPHY(POINT, 4326),
  emergency_contacts TEXT, -- JSON array of contact info
  status VARCHAR(50) DEFAULT 'active', -- 'active', 'resolved', 'dismissed'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Wallet transactions
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  transaction_type VARCHAR(50), -- 'credit', 'debit', 'refund'
  amount DECIMAL(10, 2) NOT NULL,
  ride_id UUID REFERENCES rides(id),
  description TEXT,
  balance_after DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_captains_phone ON captains(phone);
CREATE INDEX idx_captains_status ON captains(status);
CREATE INDEX idx_captains_location ON captains USING GIST(current_location);
CREATE INDEX idx_rides_passenger_id ON rides(passenger_id);
CREATE INDEX idx_rides_captain_id ON rides(captain_id);
CREATE INDEX idx_rides_status ON rides(status);
CREATE INDEX idx_rides_pickup ON rides USING GIST(pickup_location);
CREATE INDEX idx_rides_dropoff ON rides USING GIST(dropoff_location);
CREATE INDEX idx_payments_ride_id ON payments(ride_id);
CREATE INDEX idx_ratings_ride_id ON ratings(ride_id);
CREATE INDEX idx_incentives_captain_id ON incentives(captain_id);
CREATE INDEX idx_wallet_transactions_user_id ON wallet_transactions(user_id);
CREATE INDEX idx_user_addresses_user_id ON user_addresses(user_id);
CREATE INDEX idx_captain_documents_captain_id ON captain_documents(captain_id);
