import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';

const FALLBACK = [
  { id: 'user-1', name: 'Arjun Singh', phone: '9876543210', wallet_balance: 500, ride_count: 45, rating: 4.8, created_at: '2024-01-15', status: 'active' },
  { id: 'user-2', name: 'Priya Sharma', phone: '9123456789', wallet_balance: 750, ride_count: 32, rating: 4.9, created_at: '2024-02-10', status: 'active' },
  { id: 'user-3', name: 'Raj Kumar', phone: '9987654321', wallet_balance: 200, ride_count: 18, rating: 4.5, created_at: '2024-03-05', status: 'active' },
  { id: 'user-4', name: 'Neha Verma', phone: '9111222333', wallet_balance: 1200, ride_count: 56, rating: 4.7, created_at: '2023-12-20', status: 'active' },
  { id: 'user-5', name: 'Vikram Nair', phone: '9444555666', wallet_balance: 300, ride_count: 9, rating: 4.3, created_at: '2023-11-10', status: 'inactive' },
];

export default function Users() {
  const [users, setUsers] = useState(FALLBACK);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    adminAPI.getUsers().then(data => { if (data?.length) setUsers(data); }).catch(() => {});
  }, []);

  const filtered = users.filter(u => {
    const matchSearch = u.name?.toLowerCase().includes(search.toLowerCase()) || u.phone?.includes(search);
    const matchFilter = filter === 'all' || u.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ margin: 0 }}>Users</h1>
          <p style={{ margin: '4px 0 0', color: '#888', fontSize: '13px' }}>{users.length} registered passengers</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input
          type="text" placeholder="🔍  Search by name or phone..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '9px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '14px', flex: '1', minWidth: '220px' }}
        />
        {['all', 'active', 'inactive'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: '9px 18px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px', background: filter === f ? '#FF6B00' : '#f5f5f5', color: filter === f ? '#fff' : '#555' }}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Phone</th>
              <th>Wallet</th>
              <th>Rides</th>
              <th>Rating</th>
              <th>Joined</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#FF6B0020', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px' }}>
                      {u.name?.[0]}
                    </div>
                    <strong>{u.name}</strong>
                  </div>
                </td>
                <td style={{ color: '#555' }}>+91 {u.phone}</td>
                <td>₹{u.wallet_balance?.toFixed(0)}</td>
                <td>{u.ride_count || 0}</td>
                <td>{u.rating ? `⭐ ${u.rating}` : '—'}</td>
                <td style={{ color: '#888', fontSize: '13px' }}>{u.created_at?.split('T')[0]}</td>
                <td>
                  <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '600', background: u.status === 'active' ? '#4CAF5020' : '#88888820', color: u.status === 'active' ? '#4CAF50' : '#888' }}>
                    {u.status || 'active'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '40px', color: '#aaa' }}>No users found</div>}
      </div>
    </div>
  );
}
