import { useState } from 'react';
import './App.css';

// Mock Data for the UI
const metricData = [
  { id: 1, label: 'Total Ad Views', value: '124,592', change: '+12.5%', isPositive: true, icon: '👁️' },
  { id: 2, label: 'Estimated Earnings', value: '$458.20', change: '+8.2%', isPositive: true, icon: '💰' },
  { id: 3, label: 'Impressions', value: '230,120', change: '+15.3%', isPositive: true, icon: '📱' },
  { id: 4, label: 'Click Rate (CTR)', value: '1.24%', change: '-0.4%', isPositive: false, icon: '👆' }
];

const recentLogs = [
  { id: 'tx-001', user: 'user_x192', adUnit: 'Rewarded_Video_1', reward: '10 Coins', status: 'verified', time: '2 mins ago' },
  { id: 'tx-002', user: 'user_m832', adUnit: 'Interstitial_Home', reward: '-', status: 'verified', time: '15 mins ago' },
  { id: 'tx-003', user: 'user_k010', adUnit: 'Rewarded_Video_2', reward: '5 Gems', status: 'pending', time: '1 hour ago' },
  { id: 'tx-004', user: 'user_p991', adUnit: 'Banner_Footer', reward: '-', status: 'verified', time: '2 hours ago' },
];

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">A</div>
          <span>AdTracker</span>
        </div>
        
        <nav className="nav-links">
          <div 
            className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </div>
          <div 
            className={`nav-link ${activeTab === 'ssv' ? 'active' : ''}`}
            onClick={() => setActiveTab('ssv')}
          >
            🔐 SSV Logs
          </div>
          <div 
            className={`nav-link ${activeTab === 'units' ? 'active' : ''}`}
            onClick={() => setActiveTab('units')}
          >
            🧩 Ad Units
          </div>
          <div 
            className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            ⚙️ Settings
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <div>
            <h1>AdMob View Dashboard</h1>
            <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
              Real-time monitoring for your app's ad performance and SSV callbacks.
            </p>
          </div>
          <div className="user-profile glass-panel">
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Admin User</span>
            <div className="avatar"></div>
          </div>
        </header>

        {/* Metrics Section */}
        <section className="metrics-grid">
          {metricData.map(metric => (
            <div key={metric.id} className="metric-card glass-panel">
              <div className="metric-header">
                <span>{metric.label}</span>
                <span style={{ fontSize: '1.2rem' }}>{metric.icon}</span>
              </div>
              <div className="metric-value">{metric.value}</div>
              <div className={`metric-change ${metric.isPositive ? 'positive' : 'negative'}`}>
                {metric.isPositive ? '↑' : '↓'} {metric.change} from last month
              </div>
            </div>
          ))}
        </section>

        {/* Charts & Graphs placeholder */}
        <section className="charts-section">
          <div className="chart-card glass-panel">
            <h3 className="chart-title">Revenue & Views Overview</h3>
            <div className="chart-placeholder">
              [ Revenue Area Chart Simulation ]
            </div>
          </div>
          <div className="chart-card glass-panel">
            <h3 className="chart-title">Ad Unit Performance</h3>
            <div className="chart-placeholder">
              [ Pie Chart: Rewarded vs Banner vs Interstitial ]
            </div>
          </div>
        </section>

        {/* Recent Server-Side Verification Logs (SSV) */}
        <section className="table-section glass-panel">
          <h3 className="chart-title" style={{ marginBottom: '20px' }}>Recent SSV Callbacks</h3>
          <table className="recent-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>User ID</th>
                <th>Ad Unit</th>
                <th>Reward</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {recentLogs.map(log => (
                <tr key={log.id}>
                  <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>{log.id}</td>
                  <td>{log.user}</td>
                  <td>{log.adUnit}</td>
                  <td>{log.reward}</td>
                  <td>
                    <span className={`status-badge ${log.status}`}>
                      {log.status.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

      </main>
    </div>
  );
}

export default App;
