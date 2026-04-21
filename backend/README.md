# Backend API - RAPIDO

Node.js + Express REST API for the RAPIDO ride-hailing platform.

## Setup

### Install Dependencies
```bash
npm install
```

### Environment Setup
```bash
# Copy template
cp .env.example .env

# Edit .env with your values
# Key variables:
# - DB_HOST=localhost
# - DB_PORT=5432
# - DB_NAME=rapido
# - DB_USER=postgres
# - DB_PASSWORD=<your-password>
# - JWT_SECRET=<any-random-string>
# - TWILIO_ACCOUNT_SID=<from-twilio>
# - TWILIO_AUTH_TOKEN=<from-twilio>
# - RAZORPAY_KEY_ID=<from-razorpay>
# - RAZORPAY_KEY_SECRET=<from-razorpay>
```

### Database Setup
```bash
# Create database
createdb rapido

# Run migrations
npm run migrate

# (Optional) Insert sample data
npm run seed
```

### Start Development Server
```bash
npm run dev
```

Server runs on `http://localhost:5000`

## Project Structure

```
src/
├── index.js              # Server entry point
├── db/
│   ├── connection.js     # PostgreSQL pool
│   ├── schema.sql        # Database schema
│   ├── migrate.js        # Migration script
│   └── seed.js           # Seed data script
├── models/               # Data models (optional)
├── services/
│   ├── authService.js    # Authentication & OTP
│   ├── rideService.js    # Ride lifecycle
│   ├── fareService.js    # Fare calculation
│   ├── paymentService.js # Payments & wallet
│   ├── ratingService.js  # Ratings & reviews
│   └── incentiveService.js # Captain incentives
├── routes/
│   ├── auth.js           # Authentication endpoints
│   ├── ride.js           # Ride endpoints
│   ├── captain.js        # Captain endpoints
│   ├── payment.js        # Payment endpoints
│   └── rating.js         # Rating endpoints
├── middleware/
│   └── auth.js           # JWT verification
├── socket/
│   └── events.js         # Socket.IO handlers
└── utils/                # Helper functions
```

## API Endpoints

### Authentication
```
POST /api/auth/send-otp
  Body: { phone, userType: "passenger"|"captain" }
  Response: { message, otp (demo only) }

POST /api/auth/verify-otp
  Body: { phone, otp, name, userType }
  Response: { token, user: { id, phone, name, userType } }
```

### Rides
```
POST /api/ride/book
  Headers: Authorization: Bearer {token}
  Body: { rideType, pickupLat, pickupLng, dropoffLat, dropoffLng, pickupAddr, dropoffAddr, distanceKm }
  Response: { rideId, estimatedFare, surgeMultiplier, status }

GET /api/ride/:rideId
  Headers: Authorization: Bearer {token}
  Response: { ride details with passenger/captain info }

PATCH /api/ride/:rideId/status
  Headers: Authorization: Bearer {token}
  Body: { status }
  Response: { updated ride }

POST /api/ride/:rideId/cancel
  Headers: Authorization: Bearer {token}
  Body: { reason }
  Response: { message }

GET /api/ride/history/:userId
  Headers: Authorization: Bearer {token}
  Query: ?limit=10&offset=0
  Response: { rides: [...], total }
```

### Captain Endpoints
```
GET /api/captain/profile
  Headers: Authorization: Bearer {token}
  Response: { captain details }

POST /api/captain/location
  Headers: Authorization: Bearer {token}
  Body: { lat, lng }
  Response: { message }

POST /api/captain/status
  Headers: Authorization: Bearer {token}
  Body: { status: "online"|"offline" }
  Response: { message }

GET /api/captain/available-rides
  Headers: Authorization: Bearer {token}
  Response: { rides: [...] }

POST /api/captain/:rideId/accept
  Headers: Authorization: Bearer {token}
  Response: { rideId, status: "CAPTAIN_ASSIGNED" }

POST /api/captain/:rideId/decline
  Headers: Authorization: Bearer {token}
  Response: { message }
```

### Payments
```
POST /api/payment/create-order
  Headers: Authorization: Bearer {token}
  Body: { rideId, amount }
  Response: { orderId, amount, status }

POST /api/payment/verify
  Headers: Authorization: Bearer {token}
  Body: { rideId, razorpayPaymentId, razorpaySignature }
  Response: { message, rideId }

POST /api/payment/wallet/add
  Headers: Authorization: Bearer {token}
  Body: { amount }
  Response: { newBalance }

GET /api/payment/wallet/history
  Headers: Authorization: Bearer {token}
  Query: ?limit=10
  Response: { transactions: [...] }
```

### Ratings
```
POST /api/rating
  Headers: Authorization: Bearer {token}
  Body: { rideId, toId, rating: 1-5, review: "optional" }
  Response: { ratingId, message }

GET /api/rating/ride/:rideId
  Headers: Authorization: Bearer {token}
  Response: { ratings: [...] }

GET /api/rating/user/:userId
  Headers: Authorization: Bearer {token}
  Query: ?limit=10
  Response: { ratings: [...], averageRating }
```

## Database Schema

### Users Table
```sql
id UUID PRIMARY KEY
phone VARCHAR(15) UNIQUE
name VARCHAR(100)
email VARCHAR(100)
password_hash VARCHAR(255)
profile_pic_url TEXT
wallet_balance DECIMAL(10, 2)
total_rides INT
average_rating DECIMAL(3, 2)
is_verified BOOLEAN
created_at TIMESTAMP
updated_at TIMESTAMP
```

### Captains Table
```sql
id UUID PRIMARY KEY
phone VARCHAR(15) UNIQUE
name VARCHAR(100)
vehicle_type VARCHAR(20) -- 'bike', 'auto', 'cab'
vehicle_number VARCHAR(20)
vehicle_color VARCHAR(20)
current_location GEOGRAPHY(POINT)
status VARCHAR(20) -- 'online', 'offline', 'on_ride'
rating DECIMAL(3, 2)
total_rides INT
total_earnings DECIMAL(10, 2)
wallet_balance DECIMAL(10, 2)
license_number VARCHAR(50)
aadhar_number VARCHAR(12)
is_verified BOOLEAN
created_at TIMESTAMP
```

### Rides Table
```sql
id UUID PRIMARY KEY
passenger_id UUID REFERENCES users
captain_id UUID REFERENCES captains (nullable)
ride_type VARCHAR(20) -- 'bike_taxi', 'auto', 'cab'
status VARCHAR(30) -- See RIDE_STATUS enum
pickup_location GEOGRAPHY(POINT)
dropoff_location GEOGRAPHY(POINT)
pickup_address VARCHAR(255)
dropoff_address VARCHAR(255)
distance_km DECIMAL(6, 2)
estimated_fare DECIMAL(8, 2)
final_fare DECIMAL(8, 2)
promo_code_id UUID (nullable)
discount_amount DECIMAL(8, 2)
payment_method VARCHAR(20)
pin_code VARCHAR(6)
created_at TIMESTAMP
updated_at TIMESTAMP
started_at TIMESTAMP
completed_at TIMESTAMP
```

### Payments Table
```sql
id UUID PRIMARY KEY
ride_id UUID REFERENCES rides UNIQUE
user_id UUID REFERENCES users
amount DECIMAL(8, 2)
payment_method VARCHAR(20)
razorpay_order_id VARCHAR(255)
razorpay_payment_id VARCHAR(255)
razorpay_signature VARCHAR(255)
status VARCHAR(20) -- 'pending', 'completed', 'failed'
created_at TIMESTAMP
```

### Ratings Table
```sql
id UUID PRIMARY KEY
ride_id UUID REFERENCES rides
from_id UUID REFERENCES users
to_id UUID REFERENCES users
rating INT -- 1-5
review TEXT
created_at TIMESTAMP
```

### See schema.sql for complete schema

## Socket.IO Events

### Client → Server

**Captain Location**
```javascript
socket.emit('captain:location', {
  captainId: "...",
  lat: 12.9716,
  lng: 77.5946,
  rideId: "..." // current ride
})
```

**Join Ride Room**
```javascript
socket.emit('ride:join', {
  rideId: "..."
})
```

### Server → Client

**Captain Location Update** (broadcast to ride room)
```javascript
socket.on('captain:location-update', {
  captainId: "...",
  lat: 12.9716,
  lng: 77.5946,
  distance: 2.5, // km from pickup
  eta: 5 // minutes
})
```

**Ride Status Update**
```javascript
socket.on('ride:status-update', {
  rideId: "...",
  status: "CAPTAIN_ARRIVING",
  captain: { id, name, rating, phone }
})
```

**SOS Alert**
```javascript
socket.on('sos:alert', {
  rideId: "...",
  location: { lat, lng },
  emergencyContacts: [...]
})
```

## Testing

### Test Credentials
- **Passenger**: +919876543210 (OTP: 123456)
- **Captain**: +919876543211 (OTP: 123456)

### Using Postman
1. Import `postman-collection.json` (if included)
2. Set `base_url` = `http://localhost:5000/api`
3. Run Send OTP → Verify OTP to get token
4. Use token in Bearer header for subsequent requests

### Using cURL
```bash
# Send OTP
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"+919876543210","userType":"passenger"}'

# Verify OTP
curl -X POST http://localhost:5000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"+919876543210","otp":"123456","name":"Arjun Singh","userType":"passenger"}'
```

## Performance Monitoring

### Key Metrics
- API response time: Target < 200ms
- Database query time: Target < 100ms
- Socket.IO event latency: Target < 50ms

### Monitor with
```bash
# Check slow queries
SELECT query, calls, total_time FROM pg_stat_statements ORDER BY total_time DESC;

# Monitor Redis
redis-cli monitor

# Check indexes
SELECT schemaname, tablename, indexname FROM pg_indexes WHERE schemaname = 'public';
```

## Troubleshooting

**Database connection fails**
- Check PostgreSQL is running: `psql -U postgres`
- Verify .env credentials
- Ensure database exists: `\l` in psql

**OTP always works in demo**
- This is intentional for demo/testing
- Update `verifyOTP()` in authService.js for production Twilio integration

**Location updates not appearing**
- Check captain is in "online" status
- Verify ride is active (status not COMPLETED/CANCELLED)
- Check Socket.IO connection

**Payment verification failing**
- Verify Razorpay keys are correct
- Check signature calculation matches Razorpay format
- Ensure timestamps are not too old

## Deployment

See DEVELOPMENT.md for Docker and cloud deployment guides.

## Support

- 📧 support@rapido.com
- 📚 Docs: See README.md in root
- 🐛 Issues: GitHub Issues

---

Made with ❤️ by RAPIDO Team
