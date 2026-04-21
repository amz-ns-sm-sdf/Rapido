import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="layout">
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="logo">
          <h2>🏍️ RAPIDO Admin</h2>
        </div>
        <nav className="nav">
          <Link to="/" className="nav-item">
            <span className="icon">📊</span>
            <span className="label">Dashboard</span>
          </Link>
          <Link to="/users" className="nav-item">
            <span className="icon">👥</span>
            <span className="label">Users</span>
          </Link>
          <Link to="/captains" className="nav-item">
            <span className="icon">🚴</span>
            <span className="label">Captains</span>
          </Link>
          <Link to="/rides" className="nav-item">
            <span className="icon">🏍️</span>
            <span className="label">Rides</span>
          </Link>
          <Link to="/payments" className="nav-item">
            <span className="icon">💳</span>
            <span className="label">Payments</span>
          </Link>
          <Link to="/analytics" className="nav-item">
            <span className="icon">📈</span>
            <span className="label">Analytics</span>
          </Link>
          <Link to="/settings" className="nav-item">
            <span className="icon">⚙️</span>
            <span className="label">Settings</span>
          </Link>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <button 
            className="toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
          <div className="header-right">
            <input type="search" placeholder="Search..." className="search-box" />
            <div className="admin-profile">
              <span>👤 Admin</span>
            </div>
          </div>
        </header>

        <div className="content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
