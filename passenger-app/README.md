# Passenger App - React Native (Expo)

Mobile app for passengers to book and track rides on the RAPIDO platform.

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
- `j` - Go to browser Expo Go
- `r` - Reload
- `m` - Toggle menu

## Project Structure

```
screens/
├── SplashScreen.js       # App loading screen
├── LoginScreen.js        # Phone + OTP login
├── HomeScreen.js         # Map view with ride booking
├── RideSearchScreen.js   # Select ride type (Bike/Auto/Cab)
├── LiveRideScreen.js     # Real-time ride tracking
├── RideSummaryScreen.js  # Fare breakdown & payment
├── RatingScreen.js       # Post-ride rating
├── HistoryScreen.js      # Past rides
├── ProfileScreen.js      # User profile & settings
└── WalletScreen.js       # Wallet management

services/
└── api.js                # Axios HTTP client with auth

App.js                    # Navigation setup
```

## Features

### Login Flow
1. Enter phone number
2. Request OTP (SMS)
3. Enter OTP
4. Saved automatically to AsyncStorage

### Booking a Ride
1. View map with current location
2. Enter pickup & dropoff addresses
3. Select ride type (Bike/Auto/Cab)
4. View estimated fare with surge pricing
5. Confirm booking
6. Wait for captain assignment

### Live Tracking
- Real-time captain location on map
- ETA updates
- Captain details (name, rating, vehicle)
- Call/Chat buttons
- SOS emergency button

### Payments
- Multiple payment methods (Wallet, Card, Cash)
- Wallet top-up
- Transaction history
- Promo code application

### Post-Ride
- Rate captain (1-5 stars)
- Leave review
- View receipt
- Report issues

## Navigation Structure

```
Tab Navigator (5 tabs)
├── Home Tab
│   ├── HomeScreen (map)
│   ├── RideSearchScreen (select type)
│   ├── LiveRideScreen (tracking)
│   ├── RideSummaryScreen (fare review)
│   └── RatingScreen (rate ride)
├── History Tab
│   └── HistoryScreen (past rides)
├── Wallet Tab
│   ├── ProfileScreen
│   └── WalletScreen (add money)
├── Support Tab
│   └── SupportScreen (help)
└── Profile Tab
    └── ProfileScreen (settings)
```

## API Integration

### Base URL
```javascript
// In services/api.js
const API_BASE_URL = 'http://localhost:5000/api';
```

### Authentication
- Token stored in AsyncStorage
- Auto-added to all requests via Axios interceptor
- Bearer token format

### Key Endpoints Used
- `POST /auth/send-otp` - Request OTP
- `POST /auth/verify-otp` - Verify OTP & get token
- `POST /ride/book` - Book new ride
- `GET /ride/:rideId` - Get ride details
- `POST /rating` - Submit rating
- `GET /payment/wallet/history` - Get wallet transactions

## Real-time Features

### Socket.IO Events Listened
```javascript
// Captain location updates
socket.on('captain:location-update', (data) => {
  // Update captain position on map
});

// Ride status changes
socket.on('ride:status-update', (data) => {
  // Show status in UI
});
```

## Configuration

Edit these in files:

```javascript
// services/api.js
const API_BASE_URL = 'http://localhost:5000/api'; // Change if needed

// screens/RideSearchScreen.js (demo data)
const rideTypes = [
  { name: 'Bike', price: 60, eta: 3 },
  // ...
];
```

## Building & Distribution

### Android
```bash
# Install Expo CLI
npm install -g eas-cli

# Build APK
eas build --platform android

# Or for local build
npx react-native build-android
```

### iOS
```bash
# Build IPA
eas build --platform ios
```

### Web (for testing)
```bash
npm start
# Press 'w' to open in browser
```

## Permissions Required

Android:
- `ACCESS_FINE_LOCATION` - GPS location
- `INTERNET` - API calls
- `CAMERA` - Document upload

iOS:
- Location when in use
- Camera
- Photos

## Performance Tips

1. **Lazy Load**: Screens only render when navigated
2. **Optimize Images**: Use Image.getSize() for local caching
3. **Minimize Re-renders**: Use React.memo() for heavy components
4. **Socket Connection**: Auto-reconnect if disconnected
5. **Battery**: Disable location updates when app is backgrounded

## Troubleshooting

**Map not showing**
- Check Expo Maps package installed
- Verify location permissions granted
- Restart Expo app

**API calls failing**
- Verify backend running on :5000
- Check network connectivity
- Inspect Axios interceptor

**Socket not connecting**
- Verify Socket.IO library installed
- Check backend socket configuration
- View browser console for errors

**Login not working**
- Clear AsyncStorage: Edit → Clear Storage in Expo menu
- Verify .env variables
- Check phone number format

## Development Tools

### Debug Mode
```javascript
// In App.js
import { LogBox } from 'react-native';
// LogBox.ignoreAllLogs(); // Disable warnings
```

### React Navigation Inspector
Enable in Expo menu → More → React Navigation Inspector

### Redux DevTools
If using Redux, install:
```bash
npm install redux-devtools-extension
```

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Blank screen | Restart Expo app, clear cache |
| Slow maps | Reduce map detail, cache markers |
| OTP not working | Verify Twilio credentials on backend |
| Token expired | Auto-refresh or re-login |
| Location not updating | Grant location permission |

## Testing Checklist

- [ ] App starts without errors
- [ ] Login flow works end-to-end
- [ ] Map loads with current location
- [ ] Can select ride type and see fare
- [ ] Live tracking shows captain position
- [ ] Rating submission works
- [ ] Wallet page loads transaction history

## Next Steps

1. Build for physical device (Expo Go app)
2. Test on real GPS coordinates
3. Connect to live backend
4. Collect user feedback
5. Optimize performance
6. Submit to app stores

## Support

- 📖 React Native docs: https://reactnative.dev
- 🚀 Expo docs: https://docs.expo.dev
- 📚 React Navigation: https://reactnavigation.org
- 💬 Troubleshooting: See backend README for API issues

---

Built with React Native & Expo ❤️
