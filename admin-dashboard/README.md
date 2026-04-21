# Admin Dashboard - React Web

Admin panel for managing RAPIDO platform - users, captains, rides, payments, and analytics.

## Setup

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm start
```

Opens at `http://localhost:3000`

## Project Structure

```
public/
├── index.html              # HTML entry point
└── favicon.ico

src/
├── App.js                  # Router setup
├── App.css                 # Global styles
├── index.js                # React entry
├── components/
│   ├── Layout.js           # Sidebar + header layout
│   └── Layout.css
└── pages/
    ├── Dashboard.js        # Overview & KPIs
    ├── Users.js            # User management
    ├── Captains.js         # Captain management
    ├── Rides.js            # Ride monitoring
    ├── Payments.js         # Payment tracking
    ├── Analytics.js        # Reports & trends
    └── Settings.js         # System configuration
```

## Features

### Dashboard
- **4 Stat Cards**: Total users, active captains, rides, revenue with % change
- **Weekly Chart**: Bar chart showing rides & revenue by day (7 days)
- **Ride Distribution**: Pie chart showing Bike/Auto/Cab split
- **Recent Activity**: Last 3 rides with status

### User Management
- List all passengers with details
- Phone number, ride count, rating
- Joined date, current status (Active/Inactive)
- View & Edit buttons per user

### Captain Management  
- List all captains
- Phone, vehicle details, ride count, rating
- Online/Offline status
- Verification status
- Actions to View/Edit

### Ride Monitoring
- All rides with passenger & captain names
- Ride type, fare, distance
- Date/time, completion status
- Passenger rating

### Payment Tracking
- All payment transactions
- Ride ID, amount, payment method
- Razorpay order/payment IDs
- Status (Completed/Pending/Failed)

### Analytics
- **4 Metric Cards**: Total rides, avg rating, retention rate, captain utilization
- **Monthly Trend**: Line chart showing rides trend Jan-Apr
- **Revenue Trend**: Area chart showing monthly revenue ₹140k-₹270k

### Settings
- **Fare Configuration**: Set base fare & per-km rate for each vehicle type
  - Bike: ₹20 base, ₹3/km
  - Auto: ₹50 base, ₹8/km
  - Cab: ₹100 base, ₹15/km
- **System Settings**: 
  - Max surge multiplier (default 2.0)
  - Ride request timeout (default 15s)
  - Max search radius (default 5km)

## Navigation

### Sidebar Menu
```
🏍️ RAPIDO Admin
  📊 Dashboard
  👥 Users
  🚴 Captains
  🏍️ Rides
  💳 Payments
  📈 Analytics
  ⚙️ Settings
```

All routes use React Router v6.

### Header
- Toggle button (collapse sidebar)
- Search box (for future use)
- Admin profile dropdown

## Styling

### CSS Classes

**Layout**
```css
.container         /* Max-width container */
.grid, .grid-2, .grid-3, .grid-4  /* Responsive grids */
.card              /* White card with shadow */
```

**Buttons**
```css
.btn               /* Base button styling */
.btn-primary       /* Orange (#FF6B00) primary button */
.btn-secondary     /* Gray secondary button */
```

**Tables**
```css
table              /* Full-width table */
th, td             /* Header & cell styling */
tr:hover           /* Row hover effect */
```

**Status Badges**
```css
.status-badge       /* Base badge */
.status-active      /* Green for active/completed */
.status-inactive    /* Red for inactive/failed */
.status-pending     /* Blue for pending */
```

**Responsive**
```css
@media (max-width: 768px) {
  .grid-4 { grid-template-columns: repeat(2, 1fr); }
  .sidebar { display: none; }
}
```

## Component Breakdown

### Layout Component
- Collapsible sidebar (click toggle or resize)
- Header with search
- Main content area
- Navigation links with active highlighting

### Dashboard Page
- 4 stat cards with KPI data
- Bar chart (Recharts) for weekly breakdown
- Pie chart (Recharts) for ride type distribution
- Table with recent rides

### Data Visualization
Uses **Recharts** library:
- `ResponsiveContainer` - Auto-width
- `BarChart`, `LineChart`, `AreaChart`, `PieChart`
- Customizable colors and tooltips

Example:
```javascript
<ResponsiveContainer width="100%" height={300}>
  <BarChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Bar dataKey="rides" fill="#FF6B00" />
  </BarChart>
</ResponsiveContainer>
```

## API Integration (Ready for Backend)

### Currently Using Mock Data
All pages show hard-coded sample data for demo.

### To Connect Backend:

1. **Create API service** in `src/services/api.js`
```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

API.interceptors.request.use(config => {
  const token = localStorage.getItem('admin_token');
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
```

2. **Update Pages** to use API instead of hard-coded data
```javascript
useEffect(() => {
  API.get('/users').then(res => setUsers(res.data));
}, []);
```

3. **Required Backend Endpoints**
```
GET /api/users              → List users
GET /api/captains           → List captains
GET /api/rides              → List rides
GET /api/payments           → List payments
GET /api/analytics/summary  → Dashboard stats
GET /api/settings           → Get system settings
POST /api/settings          → Save settings
```

## State Management

Currently using **React Hooks** with `useState`.

For larger app, consider:
- Redux (central store)
- Context API (simple state)
- Zustand (lightweight)

## Deployment

### Build for Production
```bash
npm run build
```

Creates optimized build in `build/` directory.

### Deploy To:
- **Vercel** (recommended for React)
  ```bash
  npm install -g vercel
  vercel
  ```
- **Netlify**
  ```bash
  npm run build
  # Drag build/ folder to Netlify
  ```
- **AWS S3 + CloudFront**
- **Self-hosted on server**

## Performance

- React 18 with automatic batching
- Responsive grid system (no re-layout on resize)
- Recharts optimized rendering
- CSS transitions for smooth animations

## Accessibility

- Semantic HTML (tables, nav, main)
- ARIA labels (optional enhancement)
- Keyboard navigation ready
- Color contrast meets WCAG AA

## Customization

### Change Primary Color
Edit `App.css`:
```css
.btn-primary {
  background-color: #FF6B00; /* Change to your color */
}
```

### Change Logo
Edit `Layout.js`:
```javascript
<h2>🏍️ RAPIDO Admin</h2> {/* Change emoji or add image */}
```

### Add New Page
1. Create `src/pages/NewPage.js`
2. Add route in `App.js`
3. Add nav item in `Layout.js`

### Change Sidebar Items
Edit `Layout.js` nav items:
```javascript
<Link to="/new-page" className="nav-item">
  <span className="icon">🆕</span>
  <span className="label">New Page</span>
</Link>
```

## Testing Checklist

- [ ] Sidebar toggles open/close
- [ ] Navigation links work
- [ ] All pages load without errors
- [ ] Tables display data correctly
- [ ] Charts render properly
- [ ] Buttons are clickable
- [ ] Status badges show correct colors
- [ ] Responsive design works on mobile
- [ ] Search box is functional (future)
- [ ] Settings form can be filled

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dependencies

- `react@18.2.0` - UI library
- `react-router-dom@6.8.0` - Routing
- `recharts@2.5.0` - Charts
- `axios@1.3.2` - HTTP client
- `react-scripts@5.0.1` - Build tools

## Scripts

```bash
npm start     # Start dev server (port 3000)
npm build     # Build for production
npm test      # Run tests
npm eject     # Eject from create-react-app (not reversible)
```

## Known Limitations

- Hard-coded mock data (needs backend API)
- No real-time updates (add WebSocket/polling)
- No user authentication (add login)
- Limited error handling (add error boundaries)
- No pagination on tables (add for large datasets)

## Future Enhancements

- [ ] Real API integration
- [ ] User login & authentication
- [ ] Export data to CSV/PDF
- [ ] Advanced filters & search
- [ ] Real-time WebSocket updates
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Push notifications
- [ ] Mobile-responsive sidebar
- [ ] User activity logs

## Troubleshooting

**Port 3000 already in use**
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :3000
kill -9 <PID>
```

**Styling not applied**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server
- Check `App.css` is imported in `App.js`

**Recharts not rendering**
- Verify ResponsiveContainer parent has height
- Check data format matches chart expectations
- Console log data to verify

## Support & Docs

- 📚 React docs: https://react.dev
- 🚀 React Router: https://reactrouter.com
- 📊 Recharts: https://recharts.org
- 🎨 CSS Guide: https://developer.mozilla.org/en-US/docs/Web/CSS

---

Admin Dashboard for RAPIDO 🎯 Built with React & Recharts ❤️
