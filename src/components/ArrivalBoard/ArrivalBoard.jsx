import flightsData from '../../data/flights.json';
import styles from './ArrivalBoard.module.css';

function StatusBadge({ status }) {
  const cls = {
    'On Time': 'badge-ontime', 'Delayed': 'badge-delayed',
    'Boarding': 'badge-boarding', 'Landed': 'badge-landed', 'Cancelled': 'badge-cancelled'
  }[status] || 'badge-ontime';
  return <span className={`badge ${cls}`}><span className={styles.dot} />  {status}</span>;
}

export default function ArrivalBoard() {
  // Defensive: ensure flightsData exists and is an array
  const safeData = Array.isArray(flightsData) ? flightsData : [];
  
  const arrivals = safeData.map(f => ({
    ...f,
    displayTime: f?.arrival || 'N/A',
  }));

  return (
    <section className={styles.section} id="arrivals">
      <div className="container">
        <div className="section-header">
          <p className={styles.boardLabel}>✈ LIVE ARRIVALS</p>
          <h2 className="section-title">Arrival <span className="title-accent">Board</span></h2>
          <div className="divider" />
          <p className="section-subtitle">Real-time arrival information for all SHAKSHI AIRLINES flights</p>
        </div>

        <div className={styles.board}>
          {/* Header Row */}
          <div className={`${styles.row} ${styles.headerRow}`}>
            <span>Flight</span>
            <span>Aircraft</span>
            <span>Origin</span>
            <span>Arrival Time</span>
            <span>Gate</span>
            <span>Status</span>
          </div>

          {/* Data Rows */}
          {arrivals.map((flight, i) => (
            <div
              key={flight.id}
              className={`${styles.row} ${styles.dataRow} ${flight.status === 'Cancelled' ? styles.cancelled : ''}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className={styles.flightId}>
                <span className={styles.flightBadge}>{flight.id}</span>
              </span>
              <span className={styles.aircraft}>{flight.aircraft}</span>
              <span className={styles.origin}>
                <span className={styles.code}>{flight.fromCode}</span>
                <span className={styles.cityName}>{flight.from}</span>
              </span>
              <span className={styles.time}>{flight.displayTime}</span>
              <span className={styles.gate}>
                <span className={styles.gateBox}>{flight.gate}</span>
              </span>
              <span><StatusBadge status={flight.status} /></span>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <span className={styles.live}><span className={styles.liveDot} /> Live Updates</span>
          <span className={styles.lastUpdated}>Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </section>
  );
}
