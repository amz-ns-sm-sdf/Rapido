import React from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Analytics = () => {
  const monthlyData = [
    { month: 'Jan', rides: 2100, users: 400, revenue: 140000 },
    { month: 'Feb', rides: 2500, users: 450, revenue: 165000 },
    { month: 'Mar', rides: 3200, users: 520, revenue: 210000 },
    { month: 'Apr', rides: 4100, users: 650, revenue: 270000 },
  ];

  const analytics = [
    { label: 'Total Rides (All Time)', value: '15,430', change: '+12.5%' },
    { label: 'Average Rating', value: '4.7', change: '+0.1%' },
    { label: 'User Retention', value: '78%', change: '+5%' },
    { label: 'Captain Utilization', value: '82%', change: '+8%' },
  ];

  return (
    <div className="container">
      <h1>Analytics & Reports</h1>

      <div className="grid grid-4" style={{ marginBottom: '30px', marginTop: '20px' }}>
        {analytics.map((stat, idx) => (
          <div key={idx} className="card">
            <div style={{ fontSize: '12px', color: '#999', marginBottom: '5px' }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '12px', color: '#4CAF50' }}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Monthly Rides Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="rides" stroke="#FF6B00" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" fill="#FF6B00" stroke="#FF6B00" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
