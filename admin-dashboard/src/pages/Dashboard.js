import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const stats = [
    { label: 'Total Users', value: '1,250', change: '+12%' },
    { label: 'Active Captains', value: '380', change: '+8%' },
    { label: 'Total Rides', value: '15,430', change: '+25%' },
    { label: 'Revenue', value: '₹2.5L', change: '+18%' },
  ];

  const rideData = [
    { name: 'Mon', rides: 120, revenue: 8500 },
    { name: 'Tue', rides: 145, revenue: 9200 },
    { name: 'Wed', rides: 165, revenue: 10500 },
    { name: 'Thu', rides: 130, revenue: 8800 },
    { name: 'Fri', rides: 200, revenue: 13500 },
    { name: 'Sat', rides: 240, revenue: 16000 },
    { name: 'Sun', rides: 180, revenue: 12000 },
  ];

  const rideTypeData = [
    { name: 'Bike', value: 45 },
    { name: 'Auto', value: 30 },
    { name: 'Cab', value: 25 },
  ];

  const COLORS = ['#FF6B00', '#4CAF50', '#2196F3'];

  return (
    <div className="container">
      <h1>Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-4" style={{ marginBottom: '30px', marginTop: '20px' }}>
        {stats.map((stat, idx) => (
          <div key={idx} className="card">
            <div style={{ fontSize: '12px', color: '#999', marginBottom: '5px' }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '12px', color: '#4CAF50' }}>
              {stat.change} this month
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Weekly Rides & Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rideData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="rides" fill="#FF6B00" name="Rides" />
              <Bar yAxisId="right" dataKey="revenue" fill="#2196F3" name="Revenue (₹)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Ride Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={rideTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {rideTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '16px' }}>Recent Rides</h3>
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
            {[
              { id: 'R001', passenger: 'Arjun Singh', captain: 'Rajesh K', type: 'Bike', fare: '₹75', status: 'Completed' },
              { id: 'R002', passenger: 'Priya S', captain: 'Amit P', type: 'Auto', fare: '₹120', status: 'Completed' },
              { id: 'R003', passenger: 'Raj Kumar', captain: 'Deepak M', type: 'Cab', fare: '₹200', status: 'In Progress' },
            ].map((ride) => (
              <tr key={ride.id}>
                <td>{ride.id}</td>
                <td>{ride.passenger}</td>
                <td>{ride.captain}</td>
                <td>{ride.type}</td>
                <td>{ride.fare}</td>
                <td>
                  <span className={`status-badge ${ride.status === 'Completed' ? 'status-active' : 'status-pending'}`}>
                    {ride.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
