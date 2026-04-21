import { io } from '../index.js';
import pool from '../db/connection.js';

export function setupSocketIO(io) {
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Captain location tracking
    socket.on('captain:location', async (data) => {
      const { captainId, lat, lng, rideId } = data;

      // Broadcast to ride passengers
      socket.to(`ride:${rideId}`).emit('captain:location-update', {
        captainId,
        lat,
        lng,
        timestamp: new Date().toISOString()
      });

      // Update database
      const query = `
        UPDATE captains
        SET current_location = ST_GeographyFromText('SRID=4326;POINT(' || $2 || ' ' || $1 || ')')
        WHERE id = $3
      `;
      await pool.query(query, [lat, lng, captainId]);
    });

    // Join ride room
    socket.on('ride:join', (data) => {
      const { rideId } = data;
      socket.join(`ride:${rideId}`);
      socket.emit('ride:joined', { rideId });
    });

    // Request ride
    socket.on('ride:request', async (data) => {
      const { rideId, passengerId } = data;
      socket.broadcast.emit('ride:new-request', {
        rideId,
        passengerId,
        timestamp: new Date().toISOString()
      });
    });

    // Captain accepted ride
    socket.on('ride:accepted', (data) => {
      const { rideId, captainId } = data;
      socket.to(`ride:${rideId}`).emit('ride:captain-assigned', {
        captainId,
        timestamp: new Date().toISOString()
      });
    });

    // Ride started
    socket.on('ride:started', (data) => {
      const { rideId } = data;
      socket.to(`ride:${rideId}`).emit('ride:in-progress', {
        status: 'RIDE_STARTED',
        timestamp: new Date().toISOString()
      });
    });

    // Ride completed
    socket.on('ride:completed', (data) => {
      const { rideId } = data;
      socket.to(`ride:${rideId}`).emit('ride:ended', {
        status: 'RIDE_COMPLETED',
        timestamp: new Date().toISOString()
      });
    });

    // SOS alert
    socket.on('sos:alert', async (data) => {
      const { rideId, location, emergencyContacts } = data;
      
      // Store SOS
      const query = `
        INSERT INTO sos_reports (ride_id, initiator_id, location, emergency_contacts)
        VALUES ($1, $2, $3, $4)
      `;
      // In production: await pool.query(query, [...])

      socket.broadcast.emit('sos:alert', {
        rideId,
        location,
        timestamp: new Date().toISOString()
      });
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });
}
