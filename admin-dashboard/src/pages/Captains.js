import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';

const FALLBACK = [
  { id: 'captain-1', name: 'Rajesh Kumar', phone: '9876543211', vehicle_type: 'bike', vehicle_number: 'KA07AB1234', status: 'online', rating: 4.8, total_rides: 312, earnings: 18500, verified: true },
  { id: 'captain-2', name: 'Amit Patel', phone: '9123456780', vehicle_type: 'auto', vehicle_number: 'KA07CD5678', status: 'online', rating: 4.6, total_rides: 198, earnings: 12400, verified: true },
  { id: 'captain-3', name: 'Deepak Mehta', phone: '9333444555', vehicle_type: 'cab', vehicle_number: 'KA01MN9012', status: 'online', rating: 4.9, total_rides: 421, earnings: 32000, verified: true },
  { id: 'captain-4', name: 'Suresh Reddy', phone: '9666777888', vehicle_type: 'bike', vehicle_number: 'KA02PQ3456', status: 'offline', rating: 4.4, total_rides: 87, earnings: 5200, verified: false },
  { id: 'captain-5', name: 'Kiran Bhat', phone: '9999000111', vehicle_type: 'auto', vehicle_number: 'KA03RS7890', status: 'online', rating: 4.7, total_rides: 256, earnings: 16000, verified: true },
];

const typeIcon = { bike: '🏍️', auto: '🛺', cab: '🚗' };
const statusColor = { online: '#4CAF50', offline: '#888' };

export default function Captains() {
  const [captains, setCaptains] = useState(FALLBACK);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    adminAPI.getCaptains().then(data => { if (data?.length) setCaptains(data); }).catch(() => {});
  }, []);

  const filtered = captains.filter(c => {
    const matchSearch = c.name?.toLowerCase().includes(search.toLowerCase()) || c.vehicle_number?.includes(search.toUpperCase());
    const matchStatus = filterStatus === 'all' || c.status === filterStatus;
    const matchType = filterType === 'all' || c.vehicle_type === filterType;
    return matchSearch && matchStatus && matchType;
  });

  const online = captains.filter(c => c.status === 'online').length;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ margin: 0 }}>Captains</h1>
          <p style={{ margin: '4px 0 0', color: '#888', fontSize: '13px' }}>
            <span style={{ color: '#4CAF50', fontWeight: '600' }}>{online} online</span> · {captains.length - online} offline
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input
          type="text" placeholder="🔍  Search by name or vehicle..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '9px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '14px', flex: '1', minWidth: '200px' }}
        />
        {['all', 'online', 'offline'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)}
            style={{ padding: '9px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px', background: filterStatus === s ? '#4CAF50' : '#f5f5f5', color: filterStatus === s ? '#fff' : '#555' }}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
        {['all', 'bike', 'auto', 'cab'].map(t => (
          <button key={t} onClick={() => setFilterType(t)}
            style={{ padding: '9px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px', background: filterType === t ? '#FF6B00' : '#f5f5f5', color: filterType === t ? '#fff' : '#555' }}>
            {t === 'all' ? 'All Types' : typeIcon[t] + ' ' + t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Captain</th>
              <th>Vehicle</th>
              <th>Type</th>
              <th>Status</th>
              <th>Rating</th>
              <th>Total Rides</th>
              <th>Earnings</th>
              <th>Verified</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#FF6B0020', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>
                      {typeIcon[c.vehicle_type]}
                    </div>
                    <div>
                      <strong>{c.name}</strong>
                      <div style={{ fontSize: '11px', color: '#888' }}>+91 {c.phone}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontFamily: 'monospace', fontWeight: '600', color: '#555' }}>{c.vehicle_number}</td>
                <td style={{ textTransform: 'capitalize' }}>{c.vehicle_type}</td>
                <td>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '600', background: statusColor[c.status] + '20', color: statusColor[c.status] }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: statusColor[c.status] }} />
                    {c.status}
                  </span>
                </td>
                <td>⭐ {c.rating}</td>
                <td>{(c.total_rides || c.ride_count || 0).toLocaleString()}</td>
                <td>₹{Math.round(c.earnings || 0).toLocaleString()}</td>
                <td>
                  {c.verified
                    ? <span style={{ color: '#4CAF50', fontWeight: '600', fontSize: '13px' }}>✓ Verified</span>
                    : <span style={{ color: '#FF9800', fontWeight: '600', fontSize: '13px' }}>⏳ Pending</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '40px', color: '#aaa' }}>No captains found</div>}
      </div>
    </div>
  );
}
