import styles from './Destinations.module.css';
import { useNavigate } from 'react-router-dom';

const destinations = [
  { city: 'London', country: 'United Kingdom', code: 'LHR', emoji: '🏛', temp: '18°C', flights: 'Daily' },
  { city: 'Paris', country: 'France', code: 'CDG', emoji: '🗼', temp: '22°C', flights: '6x Weekly' },
  { city: 'Dubai', country: 'UAE', code: 'DXB', emoji: '🏙', temp: '38°C', flights: 'Daily' },
  { city: 'Singapore', country: 'Singapore', code: 'SIN', emoji: '🌆', temp: '30°C', flights: '5x Weekly' },
  { city: 'Tokyo', country: 'Japan', code: 'NRT', emoji: '⛩', temp: '24°C', flights: '4x Weekly' },
  { city: 'New York', country: 'USA', code: 'JFK', emoji: '🗽', temp: '20°C', flights: '3x Weekly' },
];

const gradients = [
  'linear-gradient(135deg, #0b1f3a, #1a3a6e)',
  'linear-gradient(135deg, #1a1a2e, #16213e)',
  'linear-gradient(135deg, #1a0a2e, #16213e)',
  'linear-gradient(135deg, #0d2137, #164065)',
  'linear-gradient(135deg, #1a0d2b, #2d1b4e)',
  'linear-gradient(135deg, #0a1628, #1a2f55)',
];

export default function Destinations() {
  const navigate = useNavigate();
  return (
    <section className={styles.section} id="destinations">
      <div className="container">
        <div className="section-header">
          <p className={styles.label}>🌍 TOP DESTINATIONS</p>
          <h2 className="section-title">Explore the <span className="title-accent">World</span></h2>
          <div className="divider" />
          <p className="section-subtitle">Fly to iconic cities with unmatched comfort and luxury</p>
        </div>
        <div className={styles.grid}>
          {destinations.map((dest, i) => (
            <div key={dest.code} className={styles.card} style={{ background: gradients[i] }}>
              {/* Background pattern */}
              <div className={styles.pattern} />

              {/* Emoji City Icon */}
              <div className={styles.cityEmoji}>{dest.emoji}</div>

              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.code}>{dest.code}</span>
                  <span className={styles.flights}>{dest.flights}</span>
                </div>
                <h3 className={styles.city}>{dest.city}</h3>
                <p className={styles.country}>{dest.country}</p>
                <div className={styles.info}>
                  <span>🌡 {dest.temp}</span>
                  <span>✈ From Delhi</span>
                </div>
                <button className={styles.exploreBtn} onClick={() => navigate(`/flights?to=${dest.code}`)}>Explore Flights →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
