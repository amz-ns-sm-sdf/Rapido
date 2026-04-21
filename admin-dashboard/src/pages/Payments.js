import React, { useState } from 'react';

const Payments = () => {
  const [payments] = useState([
    { id: 'P001', rideId: 'R001', amount: 75.50, method: 'Wallet', status: 'Completed', date: '2024-04-20 03:50 PM', razorpayId: 'pay_001' },
    { id: 'P002', rideId: 'R002', amount: 120.00, method: 'Card', status: 'Completed', date: '2024-04-20 02:20 PM', razorpayId: 'pay_002' },
    { id: 'P003', rideId: 'R003', amount: 200.50, method: 'Wallet', status: 'Pending', date: '2024-04-20 01:35 PM', razorpayId: '-' },
  ]);

  return (
    <div className="container">
      <h1>Payments Management</h1>

      <div className="card" style={{ marginTop: '20px' }}>
        <table>
          <thead>
            <tr>
              <th>Payment ID</th>
              <th>Ride ID</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Razorpay ID</th>
              <th>Status</th>
              <th>Date & Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td><strong>{payment.id}</strong></td>
                <td>{payment.rideId}</td>
                <td>₹{payment.amount}</td>
                <td>{payment.method}</td>
                <td>{payment.razorpayId}</td>
                <td>
                  <span className={`status-badge ${payment.status === 'Completed' ? 'status-active' : 'status-pending'}`}>
                    {payment.status}
                  </span>
                </td>
                <td>{payment.date}</td>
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

export default Payments;
