import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';

const FALLBACK = [
  { id: 'ride-1', passenger_name: 'Arjun Singh', captain_name: 'Rajesh Kumar', ride_type: 'bike', estimated_fare: 75, pickup_address: 'Koramangala', dropoff_address: 'Indiranagar', status: 'RIDE_COMPLETED', created_at: '2026-04-21T09:30:00Z' },
  { id: 'ride-2', passenger_name: 'Priya Sharma', captain_name: 'Amit Patel', ride_type: 'auto', estimated_fare: 120, pickup_address: 'HSR Layout', dropoff_address: 'MG Road', status: 'RIDE_COMPLETED', created_at: '2026-04-21T10:15:00Z' },
  { id: 'ride-3', passenger_name: 'Raj Kumar', captain_name: 'Deepak Mehta', ride_type: 'cab', estimated_fare: 350, pickup_address: 'Whitefield', dropoff_address: 'Airport', status: 'RIDE_COMPLETED', created_at: '2026-04-21T11:00:00Z' },
  { id: 'ride-9', passenger_name: 'Neha Verma', captain_name: 'Unassigned', ride_type: 'bike', estimated_fare: 65, pickup_address: 'Yelahanka', dropoff_address: 'Hebbal', status: 'REQUESTED', created_at: '2026-04-21T14:10:00Z' },
  { id: 'ride-10', passenger_name: 'Arjun Singh', captain_name: 'Amit Patel', ride_type: 'auto', estimated_fare: 80, pickup_address: 'Shivajinagar', dropoff_address: 'Cubbon Park', status: 'RIDE_STARTED', created_at: '2026-04-21T14:20:00Z' },
  { id: 'ride-7', passenger_name: 'Vikram Nair', captain_name: 'Kiran Bhat', ride_type: 'auto', estimated_fare: 95, pickup_address: 'Banashankari', dropoff_address: 'Rajajinagar', status: 'CANCELLED', created_at: '2026-04-20T16:00:00Z' },
];

const STATUS_COLOR = { RIDE_COMPLETED: '#4CAF50', RIDE_STARTED: '#FF6B00', CAPTAIN_ASSIGNED: '#2196F3', REQUESTED: '#FF9800', CANCELLED: '#f44336', CAPTAIN_ARRIVING: '#9C27B0' };
const STATUS_LABEL = { RIDE_COMPLETED: 'Completed', RIDE_STARTED: 'In Progress', CAPTAIN_ASSIGNED: 'Captain Assigned', REQUESTED: 'Searching', CANCELLED: 'Cancelled', CAPTAIN_ARRIVING: 'Arriving' };
const TYPE_ICON = { bike: '🏍️', auto: '🛺', cab: '🚗' };

export default function Rides() {
  const [rides, setRides] = useState(FALLBACK);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    adminAPI.getRides().then(data => { if (data?.length) setRides(data); }).catch(() => {});
  }, []);

  const filtered = rides.filter(r => {
    const matchSearch = r.passenger_name?.toLowerCase().includes(search.toLowerCase()) || r.captain_name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    const matchType = filterType === 'all' || r.ride_type === filterType;
    return matchSearch && matchStatus && matchType;
  });

  const counts = {
    total: rides.length,
    active: rides.filter(r => ['REQUESTED', 'CAPTAIN_ASSIGNED', 'CAPTAIN_ARRIVING', 'RIDE_STARTED'].includes(r.status)).length,
    completed: rides.filter(r => r.status === 'RIDE_COMPLETED').length,
    cancelled: rides.filter(r => r.status === 'CANCELLED').length,
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ margin: '0 0 4px' }}>Rides</h1>
        <p style={{ margin: 0, color: '#888', fontSize: '13px' }}>
          {counts.total} total · <span style={{ color: '#FF6B00', fontWeight: '600' }}>{counts.active} active</span> · <span style={{ color: '#4CAF50' }}>{counts.completed} completed</span> · <span style={{ color: '#f44336' }}>{counts.cancelled} cancelled</span>
        </p>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input type="text" placeholder="🔍  Search passenger or captain..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '9px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '14px', flex: '1', minWidth: '200px' }} />
        {['all', 'REQUESTED', 'RIDE_STARTED', 'RIDE_COMPLETED', 'CANCELLED'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)}
            style={{ padding: '9px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '12px', background: filterStatus === s ? (STATUS_COLOR[s] || '#FF6B00') : '#f5f5f5', color: filterStatus === s ? '#fff' : '#555' }}>
            {STATUS_LABEL[s] || 'All'}
          </button>
        ))}
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Ride ID</th>
              <th>Passenger</th>
              <th>Captain</th>
              <th>Route</th>
              <th>Type</th>
              <th>Fare</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id}>
                <td><strong style={{ color: '#FF6B00', fontFamily: 'monospace' }}>#{r.id?.slice(-4)?.toUpperCase()}</strong></td>
                <td>{r.passenger_name}</td>
                <td>{r.captain_name || '—'}</td>
                <td>
                  <div style={{ fontSize: '12px' }}>
                    <div>📍 {r.pickup_address}</div>
                    <div style={{ color: '#888' }}>→ {r.dropoff_address}</div>
                  </div>
                </td>
                <td>{TYPE_ICON[r.ride_type]} <span style={{ textTransform: 'capitalize' }}>{r.ride_type}</span></td>
                <td style={{ fontWeight: '600' }}>₹{r.estimated_fare}</td>
                <td style={{ color: '#888', fontSize: '12px' }}>{r.created_at ? new Date(r.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : '—'}</td>
                <td>
                  <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '600', background: (STATUS_COLOR[r.status] || '#888') + '20', color: STATUS_COLOR[r.status] || '#888' }}>
                    {STATUS_LABEL[r.status] || r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '40px', color: '#aaa' }}>No rides found</div>}
      </div>
    </div>
  );
}
