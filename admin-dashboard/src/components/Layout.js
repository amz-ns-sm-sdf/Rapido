import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import './Layout.css';

export default function Layout({ onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const navItems = [
    { path: '/', icon: '📊', label: 'Dashboard' },
    { path: '/users', icon: '👥', label: 'Users' },
    { path: '/captains', icon: '🚴', label: 'Captains' },
    { path: '/rides', icon: '🏍️', label: 'Rides' },
    { path: '/payments', icon: '💳', label: 'Payments' },
    { path: '/analytics', icon: '📈', label: 'Analytics' },
    { path: '/settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <div className="layout">
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="logo">
          <span style={{ fontSize: '24px' }}>🏍️</span>
          {sidebarOpen && <h2 style={{ margin: '0 0 0 8px', fontSize: '18px' }}>RAPIDO</h2>}
        </div>
        <nav className="nav">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="icon">{item.icon}</span>
              {sidebarOpen && <span className="label">{item.label}</span>}
            </Link>
          ))}
        </nav>
        {sidebarOpen && (
          <button
            onClick={onLogout}
            style={{
              margin: '16px', padding: '10px 14px', background: 'rgba(255,255,255,0.1)',
              color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer',
              width: 'calc(100% - 32px)', textAlign: 'left', fontSize: '14px',
            }}
          >
            🚪 Logout
          </button>
        )}
      </aside>

      <main className="main-content">
        <header className="header">
          <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          <div className="header-right">
            <span style={{ fontSize: '13px', color: '#888' }}>
              🟢 Live &nbsp;|&nbsp; {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
            </span>
            <div className="admin-profile">👤 Admin</div>
          </div>
        </header>
        <div className="content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
