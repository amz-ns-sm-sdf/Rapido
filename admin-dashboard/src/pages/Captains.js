import React, { useState } from 'react';

const Captains = () => {
  const [captains] = useState([
    { id: 1, name: 'Rajesh Kumar', phone: '+91 9876543210', vehicle: 'KA07AB1234', type: 'Bike', rides: 120, rating: 4.8, status: 'Online', verified: 'Yes' },
    { id: 2, name: 'Amit Patel', phone: '+91 9123456789', vehicle: 'KA07CD5678', type: 'Auto', rides: 95, rating: 4.6, status: 'Online', verified: 'Yes' },
    { id: 3, name: 'Deepak Mishra', phone: '+91 9987654321', vehicle: 'KA07EF9012', type: 'Cab', rides: 180, rating: 4.9, status: 'Offline', verified: 'Yes' },
    { id: 4, name: 'Vikram Singh', phone: '+91 9111111111', vehicle: 'KA07GH3456', type: 'Bike', rides: 45, rating: 4.3, status: 'Online', verified: 'No' },
  ]);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Captains Management</h1>
        <button className="btn btn-primary">+ Add Captain</button>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Vehicle</th>
              <th>Type</th>
              <th>Rides</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Verified</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {captains.map((captain) => (
              <tr key={captain.id}>
                <td><strong>{captain.name}</strong></td>
                <td>{captain.phone}</td>
                <td>{captain.vehicle}</td>
                <td>{captain.type}</td>
                <td>{captain.rides}</td>
                <td>⭐ {captain.rating}</td>
                <td>
                  <span className={`status-badge ${captain.status === 'Online' ? 'status-active' : 'status-inactive'}`}>
                    {captain.status}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${captain.verified === 'Yes' ? 'status-active' : 'status-pending'}`}>
                    {captain.verified}
                  </span>
                </td>
                <td>
                  <button className="btn btn-secondary" style={{ marginRight: '5px' }}>View</button>
                  <button className="btn btn-secondary">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Captains;
