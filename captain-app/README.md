# Captain App - React Native (Expo)

Mobile app for captains to accept and manage rides on the RAPIDO platform.

## Setup

### Install Dependencies
```bash
npm install
```

### Start App
```bash
npm start
```

Choose platform:
- `i` - iOS simulator
- `a` - Android emulator
- `w` - Web browser
- `j` - Expo Go
- `r` - Reload

## Project Structure

```
screens/
├── SplashScreen.js         # App loading
├── LoginScreen.js          # Phone + OTP login
├── OnboardingScreen.js     # 3-step captain setup
├── HomeScreen.js           # Map with online/offline toggle
├── RideDetailsScreen.js    # Incoming ride info
├── NavigationScreen.js     # Turn-by-turn navigation
├── PINVerificationScreen.js # Verify passenger PIN
├── EarningsScreen.js       # Earnings dashboard
├── IncentivesScreen.js     # Bonuses & rewards
├── HistoryScreen.js        # Completed rides
└── SupportScreen.js        # Help & FAQ

services/
└── api.js                  # Axios HTTP client

App.js                      # Navigation setup
```

## Features

### Authentication
- Phone + OTP login (SMS via Twilio)
- Token stored in AsyncStorage
- Auto-login if token valid

### Onboarding (First-time only)
- **Step 1**: Select vehicle type (Bike/Auto/Cab), enter vehicle number
- **Step 2**: Upload documents (license, address proof)
- **Step 3**: Select safety amenities (helmet, etc.)

### Main Features
- **Online/Offline Toggle**: Single button to go online/offline
- **Incoming Ride Requests**: 15-second timer per request
- **Accept/Decline**: Accept to get details, decline to skip
- **Navigation**: Turn-by-turn to pickup & dropoff
- **PIN Verification**: Verify passenger PIN before ride end
- **Live Location**: Broadcast location every 3 seconds
- **Earnings**: View daily/weekly/monthly earnings
- **Incentives**: Track bonuses (daily, rain, long pickup, weekly)

### Earnings Dashboard
- **4 Stat Cards**: Today's earnings, weekly, monthly, total rides
- **Weekly Chart**: Bar chart of rides & revenue by day
- **Recent Rides**: List of last 3 completed rides with details

### Incentives System
- Daily Bonus: ₹200 for 10+ rides, ₹300 for 15+, ₹500 for 20+
- Rain Bonus: ₹100 if 5+ rides during rain
- Long Pickup: ₹50 if pickup distance > 2km
- Weekly Challenge: Earn based on rides (e.g., 50 rides = ₹500)

## Navigation Structure

```
Conditional Entry
├── LoggedOut
│   ├── SplashScreen
│   └── LoginScreen
├── FirstTime (Captain)
│   └── OnboardingScreen
└── LoggedIn
    Tab Navigator (4 tabs)
    ├── Home Tab
    │   ├── HomeScreen (map)
    │   ├── RideDetailsScreen
    │   ├── NavigationScreen
    │   └── PINVerificationScreen
    ├── Earnings Tab
    │   ├── EarningsScreen
    │   └── IncentivesScreen
    ├── Rides Tab
    │   └── HistoryScreen
    └── Support Tab
        └── SupportScreen
```

## Socket.IO Events

### Listening To
```javascript
// New ride request
socket.on('ride:new-request', (rideData) => {
  // Show popup with 15s timer
});

// Ride status updates
socket.on('ride:status-update', (data) => {
  // Update UI with new status
});

// Chat messages
socket.on('chat:message', (message) => {
  // Display message
});
```

### Emitting To
```javascript
// Stream location (every 3 seconds)
socket.emit('captain:location', {
  captainId,
  lat,
  lng,
  rideId
});

// Accept ride
socket.emit('ride:accepted', {
  rideId,
  captainId
});

// Ride started
socket.emit('ride:started', {
  rideId
});
```

## API Integration

### Key Endpoints
- `POST /auth/send-otp` - Request OTP
- `POST /auth/verify-otp` - Verify & login
- `GET /captain/profile` - Get captain info
- `POST /captain/location` - Update location
- `POST /captain/status` - Toggle online/offline
- `GET /captain/available-rides` - Get nearby requests
- `POST /captain/:rideId/accept` - Accept ride
- `GET /captain/earnings` - Earnings data
- `GET /captain/incentives` - Active incentives
- `POST /captain/incentive/:id/claim` - Claim bonus

## Configuration

### Edit these files

**services/api.js**
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

**App.js**
```javascript
// Check isOnboarded from AsyncStorage
const isOnboarded = await AsyncStorage.getItem('captain_onboarded');
```

## Onboarding Flow

### Step 1: Vehicle Info
- Select type from picker (Bike, Auto, Cab)
- Enter vehicle number (e.g., KA07AB1234)
- Shows validation

### Step 2: Documents
- License image upload
- Address proof upload
- Manual file path input (for demo)

### Step 3: Safety Amenities
- Helmet checkbox
- Info about safety requirements
- "Start Earning" button

### After Onboarding
- Stored to AsyncStorage
- Redirects to HomeScreen
- Ready to receive rides

## Earnings Calculation

**Daily Earnings = Base Fares + Surge × Multiplier - Cancellations**

Example:
- Bike ride: ₹20 + (8.5 km × ₹3) = ₹45.50 base
- Auto ride: ₹50 + (12.2 km × ₹8) = ₹147.60 base
- Surge 1.5x: ₹147.60 × 1.5 = ₹221.40 final

**Weekly Chart Data**
```
Mon: 120 rides, ₹8,500 revenue
Tue: 145 rides, ₹9,200 revenue
...
```

## Incentive Tracking

Shows in IncentivesScreen:

```
Total Earned: ₹350

✓ Daily Bonus (₹200) - Earned
⏳ Rain Bonus (₹100) - Pending
✓ Long Pickup (₹50) - Earned
🎯 Weekly Challenge (₹500) - 32/50 rides
```

## Building & Distribution

### Android APK
```bash
npm install -g eas-cli
eas build --platform android
```

### iOS IPA
```bash
eas build --platform ios
```

### Local Build
```bash
npx react-native run-android
npx react-native run-ios
```

## Permissions Required

**Android**:
- `ACCESS_FINE_LOCATION` - GPS tracking
- `ACCESS_COARSE_LOCATION` - Approximate location
- `INTERNET` - API calls
- `WRITE_EXTERNAL_STORAGE` - Document upload

**iOS**:
- Location (Always)
- Camera
- Photo Library

## Performance Optimization

1. **Background Location**: Keep receiving location even when minimized
2. **Aggressive Polling**: Update location every 3 seconds for accuracy
3. **Battery Optimization**: Reduce polling when offline
4. **Map Caching**: Cache map tiles for offline use
5. **Connection Retry**: Auto-reconnect if Socket.IO disconnects

## Testing Checklist

- [ ] App starts without errors
- [ ] Login works with OTP
- [ ] First-time shows onboarding (3 steps)
- [ ] Online/offline toggle works
- [ ] Incoming ride popup appears with 15s timer
- [ ] Accept ride shows details
- [ ] Navigation screen updates ETA
- [ ] PIN verification works
- [ ] Earnings dashboard shows data
- [ ] Incentives screen loads
- [ ] History shows completed rides
- [ ] Support screen has working links

## Debugging

### Enable Debug Logging
```javascript
// In App.js
import { YellowBox } from 'react-native';
YellowBox.ignoreWarnings(['Setting a timer']);
```

### React Navigation Debug
```javascript
// In App.js
<NavigationContainer
  onReady={() => {
    console.log('Navigation ready');
  }}
>
```

### Socket Debug
```javascript
// In services/socket.js
socket.onAny((event, ...args) => {
  console.log('Socket event:', event, args);
});
```

## Common Issues

| Issue | Solution |
|-------|----------|
| Location not updating | Check Android/iOS permissions granted |
| Rides not appearing | Verify online status set to true |
| Map loading slow | Clear cache, restart app |
| Socket not connecting | Check backend running & CORS enabled |
| Earnings not showing | Verify captain has completed rides |

## Monetization

Captain earnings come from:
1. **Base Fare**: Fixed amount per ride type
2. **Distance Rate**: Per km charge (₹3-15 depending on type)
3. **Surge Multiplier**: 1.5x-2.0x during peak hours
4. **Incentives**: Bonuses for hits and special conditions

Total: **Base Fare + (Distance × Rate) × Surge + Incentives - Cancellations**

## Next Steps

1. Test onboarding on real device
2. Verify location tracking works
3. Test with real GPS coordinates
4. Collect captain feedback
5. Optimize UI/UX
6. Submit to app stores

## Support

- 🚀 Expo docs: https://docs.expo.dev
- 📱 React Native: https://reactnative.dev
- 🗺️ React Native Maps: https://github.com/react-native-maps/react-native-maps
- 💬 Backend issues: See backend README

---

Built with React Native & Expo for Captains ❤️
