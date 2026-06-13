import flightsData from '../../data/flights.json';
import styles from './DepartureBoard.module.css';

function StatusBadge({ status }) {
  const cls = {
    'On Time': 'badge-ontime', 'Delayed': 'badge-delayed',
    'Boarding': 'badge-boarding', 'Landed': 'badge-landed', 'Cancelled': 'badge-cancelled'
  }[status] || 'badge-ontime';
  return <span className={`badge ${cls}`}><span className={styles.dot} /> {status}</span>;
}

export default function DepartureBoard() {
  // Defensive: ensure flightsData exists and is an array
  const safeData = Array.isArray(flightsData) ? flightsData : [];
  
  const departures = safeData.map(f => ({ ...f }));

  return (
    <section className={styles.section} id="departures">
      <div className="container">
        <div className="section-header">
          <p className={styles.boardLabel}>🛫 DEPARTURES</p>
          <h2 className="section-title">Departure <span className="title-accent">Board</span></h2>
          <div className="divider" />
          <p className="section-subtitle">Check departure status, gate, and timing for all outbound flights</p>
        </div>

        <div className={styles.board}>
          <div className={`${styles.row} ${styles.headerRow}`}>
            <span>Flight</span>
            <span>Aircraft</span>
            <span>Destination</span>
            <span>Departs</span>
            <span>Gate</span>
            <span>Class</span>
            <span>Status</span>
          </div>

          {departures.map((flight, i) => (
            <div
              key={flight.id}
              className={`${styles.row} ${styles.dataRow} ${flight.status === 'Cancelled' ? styles.cancelled : ''}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className={styles.flightId}>
                <span className={styles.flightBadge}>{flight.id}</span>
              </span>
              <span className={styles.aircraft}>{flight.aircraft}</span>
              <span className={styles.dest}>
                <span className={styles.code}>{flight.toCode}</span>
                <span className={styles.cityName}>{flight.to}</span>
              </span>
              <span className={styles.time}>{flight.departure}</span>
              <span className={styles.gate}>
                <span className={styles.gateBox}>{flight.gate}</span>
              </span>
              <span className={styles.classType}>
                <span className={styles.classBadge}>{flight.class.split(' ')[0]}</span>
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
