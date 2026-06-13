import flightsData from '../../data/flights.json';
import { useState } from 'react';
import styles from './Dashboard.module.css';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const PIE_COLORS = { 
  'On Time': '#10b981', 
  'Delayed': '#f59e0b', 
  'Boarding': '#3A86FF', 
  'Landed': '#6366f1', 
  'Cancelled': '#ef4444' 
};

export default function Dashboard({ flights = flightsData }) {
  const [showDashboardInfo, setShowDashboardInfo] = useState(false);
  
  // Defensive: ensure flights is always an array
  const safeFlights = Array.isArray(flights) ? flights : flightsData || [];
  
  const statusCounts = safeFlights.reduce((acc, f) => {
    if (f && f.status) {
      acc[f.status] = (acc[f.status] || 0) + 1;
    }
    return acc;
  }, {});

  const pieData = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

  const routeData = safeFlights.slice(0, 7).map(f => ({
    route: `${f?.fromCode || 'XX'}→${f?.toCode || 'XX'}`,
    price: (f?.price || 0) / 1000,
    seats: f?.availableSeats || 0,
  }));

  const totalPassengers = safeFlights.reduce((a, f) => a + ((f?.seats || 0) - (f?.availableSeats || 0)), 0);
  const onTimeCount = statusCounts['On Time'] || 0;
  const delayedCount = statusCounts['Delayed'] || 0;
  const cancelledCount = statusCounts['Cancelled'] || 0;
  const onTimeRate = safeFlights.length > 0 ? Math.round((onTimeCount / safeFlights.length) * 100) : 0;

  const stats = [
    { label: 'Total Flights', value: safeFlights.length, icon: '✈', color: '#3A86FF', sub: 'In database' },
    { label: 'Flights Today', value: safeFlights.filter(f => f && f.status !== 'Landed').length, icon: '📅', color: '#4CC9F0', sub: 'Operating now' },
    { label: 'Passengers', value: totalPassengers.toLocaleString(), icon: '👥', color: '#10b981', sub: 'Boarded today' },
    { label: 'On-Time Rate', value: `${onTimeRate}%`, icon: '⏱', color: '#6366f1', sub: 'Performance' },
    { label: 'Avg Delay', value: '12 min', icon: '⚠', color: '#f59e0b', sub: 'This week' },
    { label: 'Cancelled', value: cancelledCount, icon: '❌', color: '#ef4444', sub: 'Flights today' },
  ];

  return (
    <section className={styles.section} id="dashboard">
      <div className="container">
        <div className="section-header">
          <p className={styles.label}>📊 OPERATIONS CENTER</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
            <h2 className="section-title">Flight Operations <span className="title-accent">Dashboard</span></h2>
            <button
              className={styles.infoIconBtn}
              onClick={() => setShowDashboardInfo(!showDashboardInfo)}
              onMouseEnter={() => setShowDashboardInfo(true)}
              onMouseLeave={() => setShowDashboardInfo(false)}
              title="Dashboard Metrics Explanation"
              aria-label="Dashboard information"
            >
              ℹ
            </button>
          </div>
          <div className="divider" />
          <p className="section-subtitle">Real-time analytics and performance monitoring for SHAKSHI AIRLINES</p>
        </div>

        {/* Dashboard Metrics Info Panel */}
        {showDashboardInfo && (
          <div className={styles.infoPanelContainer}>
            <div className={styles.infoPanel}>
              <h3 className={styles.infoPanelTitle}>📊 Dashboard Metrics Explained</h3>
              <div className={styles.metricsGrid}>
                <div className={styles.metricItem}>
                  <span className={styles.metricNum}>1</span>
                  <div>
                    <strong>Total Flights</strong>
                    <p>Total number of flights in the system database</p>
                  </div>
                </div>
                <div className={styles.metricItem}>
                  <span className={styles.metricNum}>2</span>
                  <div>
                    <strong>Flights Today</strong>
                    <p>Number of flights actively operating today (excluding landed flights)</p>
                  </div>
                </div>
                <div className={styles.metricItem}>
                  <span className={styles.metricNum}>3</span>
                  <div>
                    <strong>Passengers</strong>
                    <p>Total number of passengers boarded across all flights today</p>
                  </div>
                </div>
                <div className={styles.metricItem}>
                  <span className={styles.metricNum}>4</span>
                  <div>
                    <strong>On-Time Rate</strong>
                    <p>Percentage of flights departing/arriving on schedule</p>
                  </div>
                </div>
                <div className={styles.metricItem}>
                  <span className={styles.metricNum}>5</span>
                  <div>
                    <strong>Average Delay</strong>
                    <p>Average delay in minutes across all delayed flights this week</p>
                  </div>
                </div>
                <div className={styles.metricItem}>
                  <span className={styles.metricNum}>6</span>
                  <div>
                    <strong>Cancelled Flights</strong>
                    <p>Number of flights cancelled today due to operational reasons</p>
                  </div>
                </div>
              </div>
              <p className={styles.infoPanelFooter}>💡 Use the Manage tab to update flight statuses. Use the Schedule tab to add new flights.</p>
            </div>
          </div>
        )}

        {/* Stat Cards */}
        <div className={styles.statsGrid}>
          {stats.map((s, i) => (
            <div key={s.label} className={styles.statCard} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={styles.statIcon} style={{ background: `${s.color}18`, color: s.color }}>
                {s.icon}
              </div>
              <div className={styles.statBody}>
                <span className={styles.statValue} style={{ color: s.color }}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
                <span className={styles.statSub}>{s.sub}</span>
              </div>
              <div className={styles.statBar} style={{ background: `${s.color}20` }}>
                <div className={styles.statBarFill} style={{ background: s.color, width: '68%' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className={styles.chartsGrid}>
          {/* Flight Status Pie */}
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Flight Status Distribution</h3>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={PIE_COLORS[entry.name] || '#ccc'} />
                  ))}
                </Pie>
                <Tooltip formatter={(v, n) => [v, n]} />
              </PieChart>
            </ResponsiveContainer>
            <div className={styles.legend}>
              {pieData.map(e => (
                <div key={e.name} className={styles.legendItem}>
                  <span className={styles.legendDot} style={{ background: PIE_COLORS[e.name] }} />
                  <span>{e.name}</span>
                  <strong>{e.value}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Price Bar Chart */}
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Route Pricing (₹K)</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={routeData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f8" />
                <XAxis dataKey="route" fontSize={10} tick={{ fill: '#5a6a8a' }} />
                <YAxis fontSize={10} tick={{ fill: '#5a6a8a' }} />
                <Tooltip formatter={(v) => [`₹${v}K`, 'Price']} />
                <Bar dataKey="price" radius={[6, 6, 0, 0]}
                  fill="url(#barGrad)" />
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3A86FF" />
                    <stop offset="100%" stopColor="#4CC9F0" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Metrics */}
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Performance Metrics</h3>
            <div className={styles.metrics}>
              {[
                { label: 'On-Time Performance', pct: onTimeRate, color: '#10b981' },
                { label: 'Seat Occupancy', pct: 78, color: '#3A86FF' },
                { label: 'Fleet Utilization', pct: 85, color: '#6366f1' },
                { label: 'Customer Satisfaction', pct: 94, color: '#4CC9F0' },
                { label: 'Safety Score', pct: 99, color: '#f59e0b' },
              ].map(m => (
                <div key={m.label} className={styles.metric}>
                  <div className={styles.metricHead}>
                    <span>{m.label}</span>
                    <strong style={{ color: m.color }}>{m.pct}%</strong>
                  </div>
                  <div className={styles.metricBar}>
                    <div className={styles.metricFill} style={{ width: `${m.pct}%`, background: m.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Aircraft Fleet */}
        <div className={styles.fleetSection}>
          <h3 className={styles.chartTitle}>Active Fleet</h3>
          <div className={styles.fleetGrid}>
            {[
              { name: 'Boeing 737 MAX', count: 8, range: '6,570 km', capacity: 190 },
              { name: 'Airbus A320', count: 6, range: '6,100 km', capacity: 180 },
              { name: 'Boeing 777X', count: 5, range: '13,500 km', capacity: 350 },
              { name: 'Airbus A380', count: 4, range: '15,200 km', capacity: 420 },
              { name: 'Boeing 787', count: 7, range: '14,140 km', capacity: 250 },
              { name: 'Airbus A350', count: 5, range: '15,000 km', capacity: 300 },
            ].map(a => (
              <div key={a.name} className={styles.fleetCard}>
                <div className={styles.fleetIcon}>✈</div>
                <div className={styles.fleetInfo}>
                  <span className={styles.fleetName}>{a.name}</span>
                  <span className={styles.fleetDetail}>Capacity: {a.capacity} seats</span>
                  <span className={styles.fleetDetail}>Range: {a.range}</span>
                </div>
                <div className={styles.fleetCount}>{a.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
