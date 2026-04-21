## Upgrade Guide

### From v0.1 to v1.0

#### New Features in v1.0
- Real-time captain location tracking
- Socket.IO integration for live updates
- Incentive system for captains
- Advanced fare calculation with surge pricing
- Multi-ride type support (Bike, Auto, Cab)
- Emergency SOS button

#### Breaking Changes
- `RIDE_ASSIGNED` changed to `CAPTAIN_ASSIGNED`
- `CAPTAIN_ARRIVING` added as new status
- JWT token format updated - regenerate tokens

#### Migration Steps

1. **Update Database**
   ```bash
   psql rapido < migrations/v0.1_to_v1.0.sql
   ```

2. **Update .env**
   - Add `REDIS_HOST` and `REDIS_PORT`
   - Add Socket.IO configuration if needed

3. **Update API Clients**
   - Import new constants from `shared/constants.js`
   - Update ride status enum values
   - Handle new WebSocket events

4. **Restart All Services**
   ```bash
   # Backend
   npm run dev

   # Mobile Apps
   npm start

   # Admin Dashboard
   npm start
   ```

### Rollback to v0.1

```bash
git revert <v1.0-commit-hash>
psql rapido < migrations/v1.0_to_v0.1_rollback.sql
```

## Performance Tuning

### Database Optimization
- Enable PostGIS indexes: `CREATE INDEX idx_location ON rides USING GIST(pickup_location);`
- Analyze query plans: `EXPLAIN ANALYZE <query>`
- Archive old rides to separate table

### Redis Configuration
- Set max memory policy: `maxmemory-policy allkeys-lru`
- Monitor with: `redis-cli monitor`

### Socket.IO Scaling
- Use `socket.io-redis` adapter for multi-process
- Implement message compression
- Set connection timeout: `pingTimeout: 60000`

## Deployment

### Docker Deployment

**Backend Dockerfile**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY src ./src
CMD ["node", "src/index.js"]
EXPOSE 5000
```

### Cloud Platforms
- **Backend**: Deploy to Heroku, AWS EC2, or DigitalOcean
- **Mobile Apps**: Build & distribute via App Store & Play Store
- **Admin Dashboard**: Deploy to Vercel, Netlify, or S3 + CloudFront
- **Database**: Use AWS RDS PostgreSQL or managed PostgreSQL service
- **Storage**: Use S3 for images, documents

### Environment-Specific Configs
```bash
# Development
APP_ENV=development
DEBUG=true

# Production
APP_ENV=production
DEBUG=false
NODE_ENV=production
```

## Monitoring & Analytics

### Key Metrics to Track
- Active users & captains
- Average response time (captain acceptance)
- Ride completion rate
- Payment success rate
- App crash rates
- API latency (p50, p95, p99)

### Recommended Tools
- **Logging**: Sentry, LogRocket
- **APM**: New Relic, DataDog
- **Analytics**: Mixpanel, Amplitude
- **Monitoring**: Prometheus + Grafana

## Troubleshooting

### Common Issues

**Issue**: Captains not receiving ride requests
- Check Socket.IO connection: `console.log(socket.connected)`
- Verify captain is online: `SELECT status FROM captains WHERE id = '...';`
- Check Redis connectivity

**Issue**: Location updates not working
- Verify GPS permissions on mobile app
- Check location format: `POINT(lng lat)` not `POINT(lat lng)`
- Monitor WebSocket messages

**Issue**: Payment verification failing
- Verify Razorpay webhook signature
- Check `razorpay_signature` calculation
- Ensure timestamps are in sync

**Issue**: High database latency
- Check index usage: `SELECT * FROM pg_stat_user_indexes;`
- Monitor connection pool: `SELECT * FROM pg_stat_activity;`
- Consider query optimization or caching

## Security Hardening

```javascript
// Rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

// Helmet for headers
const helmet = require('helmet');
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(','),
  credentials: true
}));
```

## FAQ

**Q: Can I modify the ride types?**
A: Yes, add to `RIDE_TYPES` constant and insert into `fare_config` table.

**Q: How do I change surge pricing logic?**
A: Modify `getSurgeMultiplier()` in `fareService.js`

**Q: Can I add new payment methods?**
A: Add to `PAYMENT_METHODS` constant and implement in payment service.

**Q: How to add a new mobile screen?**
A: Create file in `screens/`, add to navigation stack, implement logic.

---

For more help, refer to the main README.md or contact support@rapido.com
