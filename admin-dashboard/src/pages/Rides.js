import React, { useState } from 'react';

const Rides = () => {
  const [rides] = useState([
    { id: 'R001', passenger: 'Arjun Singh', captain: 'Rajesh K', type: 'Bike', fare: 75.50, distance: '8.5 km', date: '2024-04-20 03:45 PM', status: 'Completed', rating: 5 },
    { id: 'R002', passenger: 'Priya S', captain: 'Amit P', type: 'Auto', fare: 120.00, distance: '12.2 km', date: '2024-04-20 02:15 PM', status: 'Completed', rating: 4 },
    { id: 'R003', passenger: 'Raj Kumar', captain: 'Deepak M', type: 'Cab', fare: 200.50, distance: '18.5 km', date: '2024-04-20 01:30 PM', status: 'In Progress', rating: 0 },
  ]);

  return (
    <div className="container">
      <h1>Rides Management</h1>

      <div className="card" style={{ marginTop: '20px' }}>
        <table>
          <thead>
            <tr>
              <th>Ride ID</th>
              <th>Passenger</th>
              <th>Captain</th>
              <th>Type</th>
              <th>Fare</th>
              <th>Distance</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rides.map((ride) => (
              <tr key={ride.id}>
                <td><strong>{ride.id}</strong></td>
                <td>{ride.passenger}</td>
                <td>{ride.captain}</td>
                <td>{ride.type}</td>
                <td>₹{ride.fare}</td>
                <td>{ride.distance}</td>
                <td>{ride.date}</td>
                <td>
                  <span className={`status-badge ${ride.status === 'Completed' ? 'status-active' : 'status-pending'}`}>
                    {ride.status}
                  </span>
                </td>
                <td>{ride.rating > 0 ? `⭐ ${ride.rating}` : '-'}</td>
                <td>
                  <button className="btn btn-secondary">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Rides;
