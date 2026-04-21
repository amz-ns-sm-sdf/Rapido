import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { Server } from 'socket.io';
import http from 'http';
import dotenv from 'dotenv';
import { initializeDB } from './db/connection.js';
import { setupSocketIO } from './socket/events.js';
import authRoutes from './routes/auth.js';
import rideRoutes from './routes/ride.js';
import captainRoutes from './routes/captain.js';
import paymentRoutes from './routes/payment.js';
import ratingRoutes from './routes/rating.js';
import adminRoutes from './routes/admin.js';
import authMiddleware from './middleware/auth.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: [
      process.env.PASSENGER_APP_URL,
      process.env.CAPTAIN_APP_URL,
      process.env.ADMIN_DASHBOARD_URL
    ],
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ride', authMiddleware, rideRoutes);
app.use('/api/captain', authMiddleware, captainRoutes);
app.use('/api/payment', authMiddleware, paymentRoutes);
app.use('/api/rating', authMiddleware, ratingRoutes);
app.use('/api/admin', adminRoutes);

// Socket.IO
setupSocketIO(io);

// Initialize DB and start server
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await initializeDB();
    console.log('✓ Database connected');
    
    server.listen(PORT, () => {
      console.log(`✓ Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('✗ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

export { io };
