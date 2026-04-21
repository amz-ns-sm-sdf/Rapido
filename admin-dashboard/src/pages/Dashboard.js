import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { adminAPI } from '../services/api';

const COLORS = ['#FF6B00', '#4CAF50', '#2196F3'];

const FALLBACK_STATS = { totalUsers: 1250, totalCaptains: 380, onlineCaptains: 124, totalRides: 15430, activeRides: 8, completedRides: 14200, totalRevenue: 248500, cancelledRides: 820 };
const FALLBACK_WEEKLY = [
  { name: 'Mon', rides: 120, revenue: 8500 }, { name: 'Tue', rides: 145, revenue: 9200 },
  { name: 'Wed', rides: 165, revenue: 10500 }, { name: 'Thu', rides: 130, revenue: 8800 },
  { name: 'Fri', rides: 200, revenue: 13500 }, { name: 'Sat', rides: 240, revenue: 16000 },
  { name: 'Sun', rides: 180, revenue: 12000 },
];
const FALLBACK_PIE = [{ name: 'Bike', value: 45 }, { name: 'Auto', value: 30 }, { name: 'Cab', value: 25 }];

export default function Dashboard() {
  const [stats, setStats] = useState(FALLBACK_STATS);
  const [weekly, setWeekly] = useState(FALLBACK_WEEKLY);
  const [pieData, setPieData] = useState(FALLBACK_PIE);
  const [recentRides, setRecentRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const load = async () => {
    try {
      const [s, analytics, rides] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getAnalytics(),
        adminAPI.getRides(),
      ]);
      setStats(s);
      if (analytics.weekly?.length) setWeekly(analytics.weekly);
      if (analytics.rideTypeBreakdown?.length) setPieData(analytics.rideTypeBreakdown);
      setRecentRides(rides.slice(0, 8));
      setLastRefresh(new Date());
    } catch {
      // backend not running — use fallback data for demo
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, []);

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers?.toLocaleString(), change: '+12%', icon: '👥', color: '#2196F3' },
    { label: 'Active Captains', value: `${stats.onlineCaptains} / ${stats.totalCaptains}`, change: '+8%', icon: '🚴', color: '#4CAF50' },
    { label: 'Total Rides', value: stats.totalRides?.toLocaleString(), change: '+25%', icon: '🏍️', color: '#FF6B00' },
    { label: 'Revenue', value: `₹${((stats.totalRevenue || 0) / 100000).toFixed(1)}L`, change: '+18%', icon: '💰', color: '#9C27B0' },
  ];

  const statusColor = { RIDE_COMPLETED: '#4CAF50', RIDE_STARTED: '#FF6B00', CAPTAIN_ASSIGNED: '#2196F3', REQUESTED: '#FF9800', CANCELLED: '#f44336' };
  const statusLabel = { RIDE_COMPLETED: 'Completed', RIDE_STARTED: 'In Progress', CAPTAIN_ASSIGNED: 'Assigned', REQUESTED: 'Searching', CANCELLED: 'Cancelled' };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ margin: 0 }}>Dashboard</h1>
          <p style={{ margin: '4px 0 0', color: '#888', fontSize: '13px' }}>
            Last updated: {lastRefresh.toLocaleTimeString()}
            {stats.activeRides > 0 && (
              <span style={{ marginLeft: '12px', color: '#FF6B00', fontWeight: '600' }}>
                🔴 {stats.activeRides} active rides
              </span>
            )}
          </p>
        </div>
        <button
          onClick={load}
          style={{ padding: '8px 16px', background: '#FF6B00', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}
        >
          ↻ Refresh
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-4" style={{ marginBottom: '28px' }}>
        {statCards.map((s, i) => (
          <div key={i} className="card" style={{ borderLeft: `4px solid ${s.color}`, padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#999', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
                <div style={{ fontSize: '26px', fontWeight: '800', marginBottom: '6px', color: '#1a1a1a' }}>{s.value}</div>
                <div style={{ fontSize: '12px', color: '#4CAF50', fontWeight: '600' }}>{s.change} this month</div>
              </div>
              <span style={{ fontSize: '28px' }}>{s.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Mini live tiles */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' }}>
        {[
          { label: 'Completed Today', value: stats.completedRides, color: '#4CAF50' },
          { label: 'Cancelled Today', value: stats.cancelledRides, color: '#f44336' },
          { label: 'Active Now', value: stats.activeRides, color: '#FF6B00' },
          { label: 'Offline Captains', value: (stats.totalCaptains || 0) - (stats.onlineCaptains || 0), color: '#888' },
        ].map((t, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: '10px', padding: '14px 20px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', flex: '1', minWidth: '120px', textAlign: 'center' }}>
            <div style={{ fontSize: '22px', fontWeight: '800', color: t.color }}>{t.value}</div>
            <div style={{ fontSize: '11px', color: '#888', marginTop: '3px' }}>{t.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-2" style={{ marginBottom: '28px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '16px', fontSize: '15px' }}>Weekly Rides & Revenue</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weekly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar yAxisId="left" dataKey="rides" fill="#FF6B00" name="Rides" radius={[3,3,0,0]} />
              <Bar yAxisId="right" dataKey="revenue" fill="#2196F3" name="Revenue (₹)" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', fontSize: '15px' }}>Ride Type Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '8px' }}>
            {pieData.map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: COLORS[i] }} />
                {d.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Rides */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ margin: 0, fontSize: '15px' }}>Recent Rides</h3>
          <a href="/rides" style={{ color: '#FF6B00', fontSize: '13px', textDecoration: 'none' }}>View all →</a>
        </div>
        <table>
          <thead>
            <tr>
              <th>Ride ID</th>
              <th>Passenger</th>
              <th>Captain</th>
              <th>Type</th>
              <th>Fare</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {(recentRides.length ? recentRides : [
              { id: 'ride-1', passenger_name: 'Arjun Singh', captain_name: 'Rajesh Kumar', ride_type: 'bike', estimated_fare: 75, status: 'RIDE_COMPLETED' },
              { id: 'ride-2', passenger_name: 'Priya Sharma', captain_name: 'Amit Patel', ride_type: 'auto', estimated_fare: 120, status: 'RIDE_COMPLETED' },
              { id: 'ride-3', passenger_name: 'Raj Kumar', captain_name: 'Deepak Mehta', ride_type: 'cab', estimated_fare: 280, status: 'RIDE_COMPLETED' },
              { id: 'ride-9', passenger_name: 'Neha Verma', captain_name: 'Unassigned', ride_type: 'bike', estimated_fare: 65, status: 'REQUESTED' },
              { id: 'ride-10', passenger_name: 'Arjun Singh', captain_name: 'Amit Patel', ride_type: 'auto', estimated_fare: 80, status: 'RIDE_STARTED' },
            ]).map(ride => (
              <tr key={ride.id}>
                <td><strong style={{ color: '#FF6B00', fontFamily: 'monospace' }}>#{ride.id?.slice(-4)?.toUpperCase()}</strong></td>
                <td>{ride.passenger_name}</td>
                <td>{ride.captain_name || 'Unassigned'}</td>
                <td style={{ textTransform: 'capitalize' }}>{ride.ride_type}</td>
                <td>₹{ride.estimated_fare}</td>
                <td>
                  <span style={{
                    padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '600',
                    background: statusColor[ride.status] + '20', color: statusColor[ride.status]
                  }}>
                    {statusLabel[ride.status] || ride.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
