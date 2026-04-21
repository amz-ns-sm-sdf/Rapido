# 🚀 RAPIDO Quick Start Guide

Get the complete RAPIDO app running in 10 minutes!

## Prerequisites

- **Node.js 14+** - Download from [nodejs.org](https://nodejs.org)
- **PostgreSQL 12+** - Download from [postgresql.org](https://www.postgresql.org/download/)
- **npm** (comes with Node.js)
- **Expo CLI** (install via `npm install -g eas-cli`)

## Step 1: Setup (2 minutes)

### Windows
```bash
# Run setup script
setup.bat

# Follow prompts
```

### Mac/Linux
```bash
# Make executable
chmod +x setup.sh

# Run
./setup.sh
```

### Manual Setup
```bash
# Install dependencies for all 4 services
cd backend && npm install && cd ..
cd passenger-app && npm install && cd ..
cd captain-app && npm install && cd ..
cd admin-dashboard && npm install && cd ..
```

## Step 2: Database Setup (2 minutes)

```bash
cd backend

# Edit .env file
# Update DB credentials (or use defaults)

# Initialize database
npm run migrate

# (Optional) Add sample data
npm run seed

cd ..
```

## Step 3: Start Services (1 minute each)

Open 4 terminal windows:

### Terminal 1 - Backend API
```bash
cd backend
npm run dev
# API runs on http://localhost:5000
```

### Terminal 2 - Passenger App
```bash
cd passenger-app
npm start
# Choose: i (iOS), a (Android), w (Web), j (Expo Go)
```

### Terminal 3 - Captain App
```bash
cd captain-app
npm start
# Choose: i, a, w, or j
```

### Terminal 4 - Admin Dashboard
```bash
cd admin-dashboard
npm start
# Opens http://localhost:3000 automatically
```

## Step 4: Test the App (3 minutes)

### Admin Dashboard
Visit `http://localhost:3000`
- Dashboard shows 4 stat cards
- Users, Captains, Rides, Payments pages
- Settings page to adjust fares

### Mobile Apps (Web/Emulator)
When each app starts, choose **w** to test in web browser.

**Passenger App Login:**
- Phone: +919876543210
- OTP: 123456 (any 6 digits work)
- Name: Arjun Singh

**Captain App Login:**
- Phone: +919876543211
- OTP: 123456
- Name: Rajesh Kumar

### Test Ride Flow
1. **Passenger App**: 
   - Click "Book Ride"
   - Select pickup/dropoff on map
   - Choose ride type
   - See estimated fare
   - Confirm booking

2. **Captain App**:
   - Go online
   - See incoming ride request (15s timer)
   - Accept ride
   - Navigate to pickup
   - Complete ride

## Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Database Connection Failed
```bash
# Check PostgreSQL running
# macOS: brew services list
# Windows: Check Services app
# Linux: sudo systemctl status postgresql

# Verify connection
psql -U postgres -h localhost
```

### "Cannot find module" Error
```bash
# Reinstall dependencies
npm install

# Clear cache
npm cache clean --force
npm install
```

### Expo Won't Start
```bash
# Clear cache
npm start -- --clear

# Or reinstall Expo CLI
npm uninstall -g expo-cli
npm install -g eas-cli
```

## File Structure Overview

```
RAPIDO/
├── backend/          ← API server (port 5000)
├── passenger-app/    ← Passenger mobile app
├── captain-app/      ← Captain mobile app
├── admin-dashboard/  ← Admin web portal (port 3000)
└── shared/           ← Shared constants
```

## What Works

### Passenger Features
✅ Login with OTP
✅ Book rides
✅ See estimated fare
✅ Track captain location (WebSocket)
✅ Rate rides
✅ View wallet

### Captain Features
✅ Login with OTP
✅ Go online/offline
✅ Receive ride requests
✅ View ride details
✅ Navigate to pickup/dropoff
✅ View earnings

### Admin Features
✅ Dashboard with KPIs
✅ User management
✅ Captain management
✅ Ride tracking
✅ Payment tracking
✅ Analytics & charts
✅ System settings

## Next Steps

After getting everything running:

1. **Explore the Codebase**
   - See `backend/README.md` for API documentation
   - See `passenger-app/README.md` for app features
   - See `captain-app/README.md` for captain features
   - See `admin-dashboard/README.md` for admin features

2. **Customize**
   - Change colors in `admin-dashboard/src/App.css`
   - Adjust fares in Settings page
   - Modify ride types in constants

3. **Deploy**
   - See `DEVELOPMENT.md` for production deployment
   - Docker setup included
   - Expo build for mobile
   - React build for admin

4. **Integrate Live Services** (if needed)
   - Replace mock Twilio OTP with real SMS
   - Replace mock Razorpay with real payments
   - Setup Firebase for push notifications
   - Add Google Maps API key

## API Testing

### Using Curl

**Send OTP**
```bash
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"+919876543210","userType":"passenger"}'
```

**Verify OTP**
```bash
curl -X POST http://localhost:5000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"+919876543210","otp":"123456","name":"Arjun Singh","userType":"passenger"}'
```

**Book Ride**
```bash
curl -X POST http://localhost:5000/api/ride/book \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{
    "rideType":"bike_taxi",
    "pickupLat":12.9716,
    "pickupLng":77.5946,
    "dropoffLat":12.9820,
    "dropoffLng":77.6060,
    "pickupAddr":"Koramangala",
    "dropoffAddr":"Indiranagar",
    "distanceKm":8.5
  }'
```

## Environment Variables

If you need to change API URLs:

**Passenger App**: `passenger-app/services/api.js`
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

**Captain App**: `captain-app/services/api.js`
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

**Admin Dashboard**: Ready to use as-is

## Performance Tips

- Use `--debug` flag for verbose logging
- Check network tab in browser DevTools
- Monitor database queries: `SELECT * FROM pg_stat_statements;`
- Profile React components: React DevTools extension

## Documentation

| Document | Purpose |
|----------|---------|
| `README.md` | Complete project guide |
| `PROJECT_SUMMARY.md` | Project overview & stats |
| `FILE_CHECKLIST.md` | All files created |
| `DEVELOPMENT.md` | Deployment & upgrades |
| `backend/README.md` | API documentation |
| `passenger-app/README.md` | Passenger app guide |
| `captain-app/README.md` | Captain app guide |
| `admin-dashboard/README.md` | Admin guide |

## Support

- 📧 Email: support@rapido.com
- 📚 Docs: See README files
- 🐛 Issues: Check troubleshooting sections
- 💬 Questions: Refer to DEVELOPMENT.md

## Success Checklist

- [ ] Backend API running on port 5000
- [ ] Database initialized
- [ ] Passenger app loads login screen
- [ ] Captain app loads login screen
- [ ] Admin dashboard opens on port 3000
- [ ] Can login with test credentials
- [ ] Can book ride as passenger
- [ ] Captain receives ride request
- [ ] Admin shows users and captains
- [ ] All 4 services running without errors

---

## 🎉 You're All Set!

RAPIDO is now running on your machine. 

**Enjoy building and customizing!** 🚀

For detailed information about each component, see the individual README files in each folder.

---

**Questions?** Check `DEVELOPMENT.md` or individual READMEs.

**Time to market**: From zero to full-featured ride-hailing app in minutes! ⚡
