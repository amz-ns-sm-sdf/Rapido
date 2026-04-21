import React, { useState } from 'react';

const Users = () => {
  const [users] = useState([
    { id: 1, name: 'Arjun Singh', phone: '+91 9876543210', rides: 45, rating: 4.8, joined: '2024-01-15', status: 'Active' },
    { id: 2, name: 'Priya Sharma', phone: '+91 9123456789', rides: 32, rating: 4.9, joined: '2024-02-10', status: 'Active' },
    { id: 3, name: 'Raj Kumar', phone: '+91 9987654321', rides: 18, rating: 4.5, joined: '2024-03-05', status: 'Inactive' },
    { id: 4, name: 'Neha Verma', phone: '+91 9111111111', rides: 56, rating: 4.7, joined: '2023-12-20', status: 'Active' },
  ]);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Users Management</h1>
        <button className="btn btn-primary">+ Add User</button>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Rides</th>
              <th>Rating</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td><strong>{user.name}</strong></td>
                <td>{user.phone}</td>
                <td>{user.rides}</td>
                <td>⭐ {user.rating}</td>
                <td>{user.joined}</td>
                <td>
                  <span className={`status-badge ${user.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                    {user.status}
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

export default Users;
