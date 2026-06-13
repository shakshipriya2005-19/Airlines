import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import flightsData from '../../data/flights.json';
import styles from './BookingPopup.module.css';

function getStatusClass(status) {
  const map = { 'On Time': 'badge-ontime', 'Delayed': 'badge-delayed', 'Boarding': 'badge-boarding', 'Landed': 'badge-landed', 'Cancelled': 'badge-cancelled' };
  return map[status] || 'badge-ontime';
}

export default function BookingPopup({ searchData, onClose }) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  // Filter by class if matched, otherwise show all
  const results = flightsData.filter(f => {
    const classMatch = !searchData.classType || f.class === searchData.classType;
    const fromMatch = !searchData.from || f.from.toLowerCase().includes(searchData.from.toLowerCase());
    const toMatch = !searchData.to || f.to.toLowerCase().includes(searchData.to.toLowerCase());
    // Show filtered or fallback all if no match
    return classMatch || fromMatch || toMatch;
  }).slice(0, 8);

  const displayFlights = results.length ? results : flightsData.slice(0, 8);

  const handleContinue = () => {
    if (!selected) return;
    onClose();
    navigate('/booking', { state: { flight: selected } });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`modal-box ${styles.box}`}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Available Flights</h2>
            <p className={styles.sub}>
              {searchData.from || 'Any'} → {searchData.to || 'Any'} · {searchData.classType} · {searchData.passengers} Pax
            </p>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Results */}
        <div className={styles.list}>
          {displayFlights.map(flight => (
            <div
              key={flight.id}
              className={`${styles.flightCard} ${selected?.id === flight.id ? styles.selectedCard : ''}`}
              onClick={() => setSelected(flight)}
            >
              {/* Radio */}
              <div className={styles.radio}>
                <div className={`${styles.radioDot} ${selected?.id === flight.id ? styles.radioActive : ''}`} />
              </div>

              {/* Route */}
              <div className={styles.route}>
                <div className={styles.routePoint}>
                  <span className={styles.code}>{flight.fromCode}</span>
                  <span className={styles.city}>{flight.from}</span>
                  <span className={styles.time}>{flight.departure}</span>
                </div>
                <div className={styles.routeMiddle}>
                  <div className={styles.routeLine}>
                    <span className={styles.planeDot}>✈</span>
                  </div>
                  <span className={styles.duration}>{flight.duration}</span>
                </div>
                <div className={styles.routePoint}>
                  <span className={styles.code}>{flight.toCode}</span>
                  <span className={styles.city}>{flight.to}</span>
                  <span className={styles.time}>{flight.arrival}</span>
                </div>
              </div>

              {/* Details */}
              <div className={styles.details}>
                <span className={`badge ${getStatusClass(flight.status)}`}>{flight.status}</span>
                <div className={styles.detailRow}>
                  <span>✈ {flight.aircraft}</span>
                  <span>🚪 Gate {flight.gate}</span>
                </div>
                <div className={styles.detailRow}>
                  <span>💺 {flight.class}</span>
                  <span>👥 {flight.availableSeats} seats left</span>
                </div>
              </div>

              {/* Price */}
              <div className={styles.price}>
                <span className={styles.priceLabel}>From</span>
                <span className={styles.priceAmount}>₹{flight.price.toLocaleString('en-IN')}</span>
                <span className={styles.pricePer}>per person</span>
                <button
                  className={`${styles.selectBtn} ${selected?.id === flight.id ? styles.selectedBtn : ''}`}
                  onClick={() => setSelected(flight)}
                >
                  {selected?.id === flight.id ? '✓ Selected' : 'Select'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          {selected && (
            <div className={styles.summary}>
              Selected: <strong>{selected.fromCode} → {selected.toCode}</strong> ·{' '}
              <strong>₹{(selected.price * searchData.passengers).toLocaleString('en-IN')}</strong> total
            </div>
          )}
          <div className={styles.footerBtns}>
            <button className="btn btn-dark" onClick={onClose}>Cancel</button>
            <button
              className="btn btn-primary"
              onClick={handleContinue}
              disabled={!selected}
              style={{ opacity: selected ? 1 : 0.5 }}
            >
              Continue Booking →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
