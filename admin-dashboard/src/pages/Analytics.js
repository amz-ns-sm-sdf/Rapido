import React, { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { adminAPI } from '../services/api';

const MONTHLY = [
  { name: 'Nov', rides: 3200, revenue: 224000, users: 180 },
  { name: 'Dec', rides: 4100, revenue: 287000, users: 210 },
  { name: 'Jan', rides: 3800, revenue: 266000, users: 195 },
  { name: 'Feb', rides: 4500, revenue: 315000, users: 240 },
  { name: 'Mar', rides: 5200, revenue: 364000, users: 285 },
  { name: 'Apr', rides: 4800, revenue: 336000, users: 260 },
];

const HOURLY = [
  { hour: '6AM', rides: 12 }, { hour: '8AM', rides: 45 }, { hour: '10AM', rides: 30 },
  { hour: '12PM', rides: 38 }, { hour: '2PM', rides: 22 }, { hour: '4PM', rides: 35 },
  { hour: '6PM', rides: 68 }, { hour: '8PM', rides: 52 }, { hour: '10PM', rides: 20 },
];

const CITY_ZONES = [
  { name: 'Koramangala', rides: 2850, color: '#FF6B00' },
  { name: 'Indiranagar', rides: 2100, color: '#4CAF50' },
  { name: 'HSR Layout', rides: 1800, color: '#2196F3' },
  { name: 'Whitefield', rides: 1400, color: '#9C27B0' },
  { name: 'Jayanagar', rides: 1200, color: '#FF9800' },
];

export default function Analytics() {
  const [weekly, setWeekly] = useState([
    { name: 'Mon', rides: 120, revenue: 8500 }, { name: 'Tue', rides: 145, revenue: 9200 },
    { name: 'Wed', rides: 165, revenue: 10500 }, { name: 'Thu', rides: 130, revenue: 8800 },
    { name: 'Fri', rides: 200, revenue: 13500 }, { name: 'Sat', rides: 240, revenue: 16000 },
    { name: 'Sun', rides: 180, revenue: 12000 },
  ]);
  const [tab, setTab] = useState('weekly');

  useEffect(() => {
    adminAPI.getAnalytics().then(data => { if (data?.weekly?.length) setWeekly(data.weekly); }).catch(() => {});
  }, []);

  const tabData = tab === 'weekly' ? weekly : MONTHLY;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '24px' }}>Analytics</h1>

      <div className="grid grid-4" style={{ marginBottom: '28px' }}>
        {[
          { label: 'Avg. Fare / Ride', value: '₹152', change: '+5%', color: '#FF6B00' },
          { label: 'Completion Rate', value: '94.6%', change: '+1.2%', color: '#4CAF50' },
          { label: 'Avg. Rating', value: '4.7 ⭐', change: '+0.1', color: '#2196F3' },
          { label: 'Peak Hour', value: '6–8 PM', change: '68 rides/hr', color: '#9C27B0' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ borderLeft: `4px solid ${s.color}`, padding: '18px' }}>
            <div style={{ fontSize: '11px', color: '#999', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>{s.label}</div>
            <div style={{ fontSize: '22px', fontWeight: '800', marginBottom: '4px' }}>{s.value}</div>
            <div style={{ fontSize: '12px', color: '#4CAF50', fontWeight: '600' }}>{s.change}</div>
          </div>
        ))}
      </div>

      {/* Tab switcher */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['weekly', 'monthly'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px', background: tab === t ? '#FF6B00' : '#f5f5f5', color: tab === t ? '#fff' : '#555' }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-2" style={{ marginBottom: '28px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '16px', fontSize: '15px' }}>Rides & Revenue ({tab})</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={tabData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#FF6B00" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Area type="monotone" dataKey="rides" stroke="#FF6B00" fill="url(#colorRev)" name="Rides" />
              <Line type="monotone" dataKey="revenue" stroke="#2196F3" name="Revenue (₹)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', fontSize: '15px' }}>Rides by Hour (Today)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={HOURLY}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="hour" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="rides" fill="#FF6B00" radius={[3, 3, 0, 0]} name="Rides" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '16px', fontSize: '15px' }}>Top Zones by Ride Volume</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {CITY_ZONES.map((z, i) => {
            const pct = Math.round((z.rides / CITY_ZONES[0].rides) * 100);
            return (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '600' }}>{z.name}</span>
                  <span style={{ fontSize: '13px', color: '#555' }}>{z.rides.toLocaleString()} rides</span>
                </div>
                <div style={{ height: '8px', background: '#f0f0f0', borderRadius: '4px' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: z.color, borderRadius: '4px', transition: 'width 0.6s ease' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
