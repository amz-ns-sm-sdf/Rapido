import React, { useState } from 'react';

const PAYMENTS = [
  { id: 'P001', rideId: 'ride-1', passenger: 'Arjun Singh', amount: 75, method: 'Wallet', status: 'Success', date: '2026-04-21 09:45 AM', txnId: 'TXN7842001' },
  { id: 'P002', rideId: 'ride-2', passenger: 'Priya Sharma', amount: 120, method: 'UPI', status: 'Success', date: '2026-04-21 10:30 AM', txnId: 'TXN7842002' },
  { id: 'P003', rideId: 'ride-3', passenger: 'Raj Kumar', amount: 350, method: 'Card', status: 'Success', date: '2026-04-21 11:20 AM', txnId: 'TXN7842003' },
  { id: 'P004', rideId: 'ride-4', passenger: 'Neha Verma', amount: 55, method: 'Wallet', status: 'Success', date: '2026-04-21 12:10 PM', txnId: 'TXN7842004' },
  { id: 'P005', rideId: 'ride-5', passenger: 'Arjun Singh', amount: 180, method: 'Cash', status: 'Success', date: '2026-04-21 01:00 PM', txnId: 'TXN7842005' },
  { id: 'P006', rideId: 'ride-7', passenger: 'Vikram Nair', amount: 0, method: 'Wallet', status: 'Refunded', date: '2026-04-20 04:15 PM', txnId: 'TXN7841006' },
  { id: 'P007', rideId: 'ride-6', passenger: 'Priya Sharma', amount: 280, method: 'UPI', status: 'Success', date: '2026-04-20 03:45 PM', txnId: 'TXN7841007' },
  { id: 'P008', rideId: 'ride-8', passenger: 'Raj Kumar', amount: 45, method: 'Wallet', status: 'Success', date: '2026-04-20 02:00 PM', txnId: 'TXN7841008' },
];

const STATUS_COLOR = { Success: '#4CAF50', Refunded: '#FF9800', Failed: '#f44336', Pending: '#2196F3' };
const METHOD_ICON = { Wallet: '👛', UPI: '📱', Card: '💳', Cash: '💵' };

export default function Payments() {
  const [search, setSearch] = useState('');
  const [filterMethod, setFilterMethod] = useState('all');

  const filtered = PAYMENTS.filter(p => {
    const matchSearch = p.passenger?.toLowerCase().includes(search.toLowerCase()) || p.txnId?.includes(search.toUpperCase());
    const matchMethod = filterMethod === 'all' || p.method === filterMethod;
    return matchSearch && matchMethod;
  });

  const totalRevenue = PAYMENTS.filter(p => p.status === 'Success').reduce((sum, p) => sum + p.amount, 0);
  const totalTxns = PAYMENTS.length;

  return (
    <div className="container">
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ margin: '0 0 4px' }}>Payments</h1>
        <p style={{ margin: 0, color: '#888', fontSize: '13px' }}>{totalTxns} transactions · ₹{totalRevenue.toLocaleString()} revenue</p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        {[
          { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: '💰', color: '#FF6B00' },
          { label: 'Wallet Payments', value: PAYMENTS.filter(p => p.method === 'Wallet').length, icon: '👛', color: '#4CAF50' },
          { label: 'UPI / Card', value: PAYMENTS.filter(p => ['UPI', 'Card'].includes(p.method)).length, icon: '📱', color: '#2196F3' },
          { label: 'Refunds', value: PAYMENTS.filter(p => p.status === 'Refunded').length, icon: '↩️', color: '#FF9800' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ borderLeft: `4px solid ${s.color}`, padding: '18px' }}>
            <div style={{ fontSize: '11px', color: '#999', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>{s.label}</div>
            <div style={{ fontSize: '24px', fontWeight: '800' }}>{s.value}</div>
            <div style={{ fontSize: '22px', marginTop: '6px' }}>{s.icon}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <input type="text" placeholder="🔍  Search passenger or transaction ID..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '9px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '14px', flex: '1', minWidth: '220px' }} />
        {['all', 'Wallet', 'UPI', 'Card', 'Cash'].map(m => (
          <button key={m} onClick={() => setFilterMethod(m)}
            style={{ padding: '9px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px', background: filterMethod === m ? '#FF6B00' : '#f5f5f5', color: filterMethod === m ? '#fff' : '#555' }}>
            {m === 'all' ? 'All Methods' : METHOD_ICON[m] + ' ' + m}
          </button>
        ))}
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Txn ID</th>
              <th>Passenger</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Date & Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td><span style={{ fontFamily: 'monospace', fontSize: '12px', color: '#555' }}>{p.txnId}</span></td>
                <td>{p.passenger}</td>
                <td><strong>₹{p.amount}</strong></td>
                <td>{METHOD_ICON[p.method]} {p.method}</td>
                <td style={{ color: '#888', fontSize: '13px' }}>{p.date}</td>
                <td>
                  <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '600', background: (STATUS_COLOR[p.status] || '#888') + '20', color: STATUS_COLOR[p.status] || '#888' }}>
                    {p.status}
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
