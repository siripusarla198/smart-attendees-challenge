"use client";

import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [density, setDensity] = useState(42000);
  const [incidents, setIncidents] = useState(2);
  const [waitTimes, setWaitTimes] = useState({ food: 12, restrooms: 5 });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDensity(prev => prev + Math.floor(Math.random() * 50) - 20);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#fff' }}>VenueConnect</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '4px' }}>Staff Dashboard</p>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <a href="#" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '500' }}>Overview</a>
          <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Live Map</a>
          <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Incidents</a>
          <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Analytics</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <h1>Real-Time Overview</h1>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Last updated: Just now</span>
            <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '20px' }}>
              <span className="alert-indicator status-normal" style={{ marginRight: '8px' }}></span>
              System Normal
            </div>
          </div>
        </header>

        <div className="stats-grid">
          {/* Total Crowd */}
          <div className="glass-panel stat-card">
            <span className="stat-label">Total Attendees (Est.)</span>
            <span className="stat-value">{density.toLocaleString()}</span>
            <div style={{ color: 'var(--accent-green)', fontSize: '14px', marginTop: '8px' }}>
              ↑ 2.4% from last hour
            </div>
          </div>

          {/* Active Incidents */}
          <div className="glass-panel stat-card">
            <span className="stat-label">Active Incidents</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="stat-value">{incidents}</span>
              {incidents > 0 && <span className="alert-indicator"></span>}
            </div>
            <div style={{ color: 'var(--accent-red)', fontSize: '14px', marginTop: '8px' }}>
              Requires attention
            </div>
          </div>

          {/* Avg Wait Time */}
          <div className="glass-panel stat-card">
            <span className="stat-label">Avg Concession Wait</span>
            <span className="stat-value">{waitTimes.food} min</span>
            <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '8px' }}>
              Restrooms: {waitTimes.restrooms} min
            </div>
          </div>
        </div>

        {/* Live Map Stub */}
        <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>Venue Heatmap</h2>
          <div style={{ 
            flex: 1, 
            background: 'rgba(255,255,255,0.02)', 
            borderRadius: 'var(--border-radius-md)',
            border: '1px dashed var(--glass-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-secondary)'
          }}>
            <p>Interactive Map Component Loading...</p>
          </div>
        </div>
      </main>
    </div>
  );
}
