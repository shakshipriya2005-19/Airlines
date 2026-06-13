import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Dashboard from '../components/Dashboard/Dashboard';
import Footer from '../components/Footer/Footer';
import flightsData from '../data/flights.json';
import styles from './DashboardPage.module.css';

const CITIES = [
  'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad',
  'Dubai', 'London', 'Paris', 'Singapore', 'Tokyo', 'New York'
];
const CODES = {
  Delhi: 'DEL', Mumbai: 'BOM', Bangalore: 'BLR', Chennai: 'MAA', Kolkata: 'CCU', Hyderabad: 'HYD',
  Dubai: 'DXB', London: 'LHR', Paris: 'CDG', Singapore: 'SIN', Tokyo: 'NRT', 'New York': 'JFK'
};
const CLASSES = ['Economy', 'Premium Economy', 'Business', 'First Class'];
const AIRCRAFT_MODELS = ['Boeing 737', 'Boeing 787', 'Airbus A320', 'Airbus A350', 'Boeing 777X', 'Airbus A380'];

export default function DashboardPage() {
  // Load flights from localStorage if exists, else load from json
  const [flights, setFlights] = useState(() => {
    const saved = localStorage.getItem('shakshi_flights');
    return saved ? JSON.parse(saved) : flightsData;
  });

  const [activeTab, setActiveTab] = useState('analytics'); // 'analytics' | 'manage' | 'schedule'
  const [newFlight, setNewFlight] = useState({
    from: 'Delhi',
    to: 'Mumbai',
    departure: '12:00',
    arrival: '14:15',
    duration: '2h 15m',
    classType: 'Economy',
    price: 5000,
    aircraft: 'Boeing 737',
    gate: 'A5',
    status: 'On Time'
  });

  useEffect(() => {
    localStorage.setItem('shakshi_flights', JSON.stringify(flights));
  }, [flights]);

  const handleCancelFlight = (id) => {
    setFlights(prev => 
      prev.map(f => f.id === id ? { ...f, status: 'Cancelled', availableSeats: 0 } : f)
    );
  };

  const handleDelayFlight = (id) => {
    setFlights(prev => 
      prev.map(f => f.id === id ? { ...f, status: 'Delayed' } : f)
    );
  };

  const handleBoardFlight = (id) => {
    setFlights(prev => 
      prev.map(f => f.id === id ? { ...f, status: 'Boarding' } : f)
    );
  };

  const handleLandFlight = (id) => {
    setFlights(prev => 
      prev.map(f => f.id === id ? { ...f, status: 'Landed' } : f)
    );
  };

  const handleCreateFlight = (e) => {
    e.preventDefault();
    if (newFlight.from === newFlight.to) {
      alert('Origin and Destination must be different.');
      return;
    }

    const durationHour = Math.abs(parseInt(newFlight.arrival.split(':')[0]) - parseInt(newFlight.departure.split(':')[0]));
    const durationMin = Math.abs(parseInt(newFlight.arrival.split(':')[1]) - parseInt(newFlight.departure.split(':')[1]));
    const computedDuration = `${durationHour}h ${durationMin}m`;

    const scheduled = {
      id: `SK${Math.floor(100 + Math.random() * 900)}`,
      airline: 'SHAKSHI AIRLINES',
      from: newFlight.from,
      fromCode: CODES[newFlight.from] || 'DEL',
      to: newFlight.to,
      toCode: CODES[newFlight.to] || 'BOM',
      departure: newFlight.departure,
      arrival: newFlight.arrival,
      duration: computedDuration,
      date: new Date().toISOString().split('T')[0],
      gate: newFlight.gate || `G${Math.floor(1 + Math.random() * 12)}`,
      status: 'On Time',
      class: newFlight.classType,
      price: Number(newFlight.price),
      aircraft: newFlight.aircraft,
      seats: 180,
      availableSeats: 180
    };

    setFlights(prev => [scheduled, ...prev]);
    setActiveTab('manage');
    setNewFlight({
      from: 'Delhi',
      to: 'Mumbai',
      departure: '12:00',
      arrival: '14:15',
      duration: '2h 15m',
      classType: 'Economy',
      price: 5000,
      aircraft: 'Boeing 737',
      gate: 'A5',
      status: 'On Time'
    });
  };

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className="container">
          {/* Header */}
          <div className={styles.header}>
            <div>
              <p className={styles.label}>📊 OPERATIONS HQ</p>
              <h1 className={styles.title}>System Control & Operations</h1>
            </div>
            <div className={styles.navTabs}>
              <button 
                className={`${styles.tabBtn} ${activeTab === 'analytics' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('analytics')}
              >
                📈 Analytics
              </button>
              <button 
                className={`${styles.tabBtn} ${activeTab === 'manage' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('manage')}
              >
                🛠 Manage Flights
              </button>
              <button 
                className={`${styles.tabBtn} ${activeTab === 'schedule' ? styles.activeTab : ''}`}
                onClick={() => setActiveTab('schedule')}
              >
                📅 Schedule Flight
              </button>
            </div>
          </div>

          {/* Sub-Views */}
          {activeTab === 'analytics' && (
            <div className={styles.fadeContent}>
              <Dashboard flights={flights} />
            </div>
          )}

          {activeTab === 'manage' && (
            <div className={styles.manageSection}>
              <div className={styles.cardHeader}>
                <h3>Live Operations Logs</h3>
                <p>Monitor status, update, or cancel flights</p>
              </div>

              <div className={styles.logsTable}>
                <div className={styles.tableHeader}>
                  <span>ID</span>
                  <span>Route</span>
                  <span>Timing</span>
                  <span>Aircraft</span>
                  <span>Gate / Class</span>
                  <span>Status</span>
                  <span>Actions</span>
                </div>
                <div className={styles.tableBody}>
                  {flights.map(flight => (
                    <div key={flight.id} className={`${styles.tableRow} ${flight.status === 'Cancelled' ? styles.cancelledRow : ''}`}>
                      <span className={styles.flightId}>{flight.id}</span>
                      <span className={styles.route}>
                        <strong>{flight.fromCode} → {flight.toCode}</strong>
                        <small>{flight.from} to {flight.to}</small>
                      </span>
                      <span className={styles.timing}>
                        <strong>⏰ {flight.departure} – {flight.arrival}</strong>
                        <small>Duration: {flight.duration}</small>
                      </span>
                      <span>✈ {flight.aircraft}</span>
                      <span className={styles.gateClass}>
                        <strong>🚪 Gate {flight.gate}</strong>
                        <small>{flight.class}</small>
                      </span>
                      <span className={styles.statusCell}>
                        <span className={`${styles.statusBadge} ${
                          flight.status === 'On Time' ? styles.badgeOntime :
                          flight.status === 'Delayed' ? styles.badgeDelayed :
                          flight.status === 'Boarding' ? styles.badgeBoarding :
                          flight.status === 'Landed' ? styles.badgeLanded : styles.badgeCancelled
                        }`}>{flight.status}</span>
                      </span>
                      <div className={styles.actions}>
                        {flight.status !== 'Cancelled' && flight.status !== 'Landed' && (
                          <>
                            <button className={styles.actionBtnDelay} onClick={() => handleDelayFlight(flight.id)} title="Delay Flight">⏱ Delay</button>
                            <button className={styles.actionBtnBoard} onClick={() => handleBoardFlight(flight.id)} title="Start Boarding">🚪 Board</button>
                            <button className={styles.actionBtnLand} onClick={() => handleLandFlight(flight.id)} title="Land Flight">🛬 Land</button>
                            <button className={styles.actionBtnCancel} onClick={() => handleCancelFlight(flight.id)} title="Cancel Flight">❌ Cancel</button>
                          </>
                        )}
                        {(flight.status === 'Cancelled' || flight.status === 'Landed') && (
                          <span className={styles.noAction}>No operations required</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className={styles.scheduleSection}>
              <div className={styles.formContainer}>
                <h3>Schedule New Flight Route</h3>
                <p>Register a flight, assign assets, and define gates</p>
                <form onSubmit={handleCreateFlight} className={styles.form}>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label>Origin City</label>
                      <select 
                        value={newFlight.from}
                        onChange={(e) => setNewFlight(f => ({ ...f, from: e.target.value }))}
                      >
                        {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className={styles.formField}>
                      <label>Destination City</label>
                      <select 
                        value={newFlight.to}
                        onChange={(e) => setNewFlight(f => ({ ...f, to: e.target.value }))}
                      >
                        {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label>Departure Time</label>
                      <input 
                        type="time" 
                        value={newFlight.departure}
                        onChange={(e) => setNewFlight(f => ({ ...f, departure: e.target.value }))}
                        required
                      />
                    </div>
                    <div className={styles.formField}>
                      <label>Arrival Time</label>
                      <input 
                        type="time" 
                        value={newFlight.arrival}
                        onChange={(e) => setNewFlight(f => ({ ...f, arrival: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label>Aircraft Fleet</label>
                      <select 
                        value={newFlight.aircraft}
                        onChange={(e) => setNewFlight(f => ({ ...f, aircraft: e.target.value }))}
                      >
                        {AIRCRAFT_MODELS.map(a => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </div>
                    <div className={styles.formField}>
                      <label>Gate</label>
                      <input 
                        type="text" 
                        placeholder="e.g. A12"
                        value={newFlight.gate}
                        onChange={(e) => setNewFlight(f => ({ ...f, gate: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label>Class Category</label>
                      <select 
                        value={newFlight.classType}
                        onChange={(e) => setNewFlight(f => ({ ...f, classType: e.target.value }))}
                      >
                        {CLASSES.map(cls => <option key={cls} value={cls}>{cls}</option>)}
                      </select>
                    </div>
                    <div className={styles.formField}>
                      <label>Ticket Price (₹)</label>
                      <input 
                        type="number" 
                        min="1000" 
                        max="300000"
                        value={newFlight.price}
                        onChange={(e) => setNewFlight(f => ({ ...f, price: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.9rem' }}>
                    ✈ Schedule Flight Route
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
