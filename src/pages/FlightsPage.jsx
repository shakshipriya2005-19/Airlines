import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import flightsData from '../data/flights.json';
import styles from './FlightsPage.module.css';

function StatusBadge({ status }) {
  const cls = {
    'On Time': styles.badgeOntime,
    'Delayed': styles.badgeDelayed,
    'Boarding': styles.badgeBoarding,
    'Landed': styles.badgeLanded,
    'Cancelled': styles.badgeCancelled
  }[status] || styles.badgeOntime;

  return (
    <span className={`${styles.badge} ${cls}`}>
      <span className={styles.badgeDot} /> {status}
    </span>
  );
}

export default function FlightsPage() {
  const [boardType, setBoardType] = useState('departures'); // 'departures' | 'arrivals'
  const [search, setSearch] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter flights
  const filteredFlights = flightsData.filter(flight => {
    // If arrivals, origin is anything else, and destination is DEL (our main hub/focus in Delhi)
    // Wait, let's look at flightsData. It has:
    // arrivals: flights where fromCode !== 'DEL' and toCode === 'DEL'? No, let's check flightsData.
    // In flightsData:
    // DEL -> BOM, BOM -> LHR, DEL -> DXB, MAA -> SIN, BLR -> NRT, CCU -> CDG, HYD -> JFK, BOM -> DEL, DEL -> BKK, BOM -> SYD...
    // Let's make it simpler:
    // Departures: Flights leaving from DEL, or all flights if we display outbound flight flows.
    // Let's check: in ArrivalBoard.jsx, arrivals was flightsData.map(f => ({ ...f, displayTime: f.arrival }))
    // in DepartureBoard.jsx, departures was flightsData.map(f => ({ ...f }))
    // Wait, let's keep that behavior! For Departures, we list all flights showing departure time. For Arrivals, we show them with arrival time.
    // Or we can define:
    // Departures: Flights where the origin is one of the domestic hubs (DEL, BOM, BLR, etc.) and they are leaving.
    // Arrivals: Flights arriving at these destinations.
    // Let's simply separate them based on:
    // Departures: show departure time as primary, sort by departure time.
    // Arrivals: show arrival time as primary, sort by arrival time.
    const query = search.toLowerCase();
    const matchQuery = 
      flight.id.toLowerCase().includes(query) ||
      flight.from.toLowerCase().includes(query) ||
      flight.to.toLowerCase().includes(query) ||
      flight.fromCode.toLowerCase().includes(query) ||
      flight.toCode.toLowerCase().includes(query) ||
      flight.aircraft.toLowerCase().includes(query) ||
      flight.status.toLowerCase().includes(query);
    
    return matchQuery;
  });

  // Sort by time
  const sortedFlights = [...filteredFlights].sort((a, b) => {
    const timeA = boardType === 'departures' ? a.departure : a.arrival;
    const timeB = boardType === 'departures' ? b.departure : b.arrival;
    return timeA.localeCompare(timeB);
  });

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.boardHeader}>
            <div>
              <p className={styles.subLabel}>✈ LIVE FLIGHT INFORMATION</p>
              <h1 className={styles.title}>
                Flight Information <span className="title-accent">Display System</span>
              </h1>
            </div>
            <div className={styles.clockCard}>
              <span className={styles.clockLabel}>NEW DELHI DEL</span>
              <span className={styles.clockTime}>{currentTime.toLocaleTimeString()}</span>
            </div>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            <div className={styles.tabs}>
              <button
                className={`${styles.tabBtn} ${boardType === 'departures' ? styles.activeTab : ''}`}
                onClick={() => setBoardType('departures')}
              >
                🛫 Departures
              </button>
              <button
                className={`${styles.tabBtn} ${boardType === 'arrivals' ? styles.activeTab : ''}`}
                onClick={() => setBoardType('arrivals')}
              >
                🛬 Arrivals
              </button>
            </div>

            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="text"
                placeholder="Search flight, city, code, aircraft..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
              />
              {search && (
                <button className={styles.clearBtn} onClick={() => setSearch('')}>
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Board Grid */}
          <div className={styles.board}>
            {/* Table Header */}
            <div className={styles.tableHeader}>
              <span>Flight</span>
              <span>Aircraft</span>
              <span>{boardType === 'departures' ? 'Destination' : 'Origin'}</span>
              <span>{boardType === 'departures' ? 'Departs' : 'Arrives'}</span>
              <span>Gate</span>
              <span className={styles.hideMobile}>Class</span>
              <span>Status</span>
            </div>

            {/* Table Body */}
            <div className={styles.rowsContainer}>
              <AnimatePresence mode="popLayout">
                {sortedFlights.length > 0 ? (
                  sortedFlights.map((flight) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      key={flight.id}
                      className={`${styles.row} ${flight.status === 'Cancelled' ? styles.cancelledRow : ''}`}
                    >
                      <span className={styles.flightId}>
                        <span className={styles.idBadge}>{flight.id}</span>
                      </span>
                      <span className={styles.aircraft}>{flight.aircraft}</span>
                      <span className={styles.route}>
                        <span className={styles.airportCode}>
                          {boardType === 'departures' ? flight.toCode : flight.fromCode}
                        </span>
                        <span className={styles.cityName}>
                          {boardType === 'departures' ? flight.to : flight.from}
                        </span>
                      </span>
                      <span className={styles.time}>
                        {boardType === 'departures' ? flight.departure : flight.arrival}
                      </span>
                      <span className={styles.gate}>
                        <span className={styles.gateBadge}>{flight.gate}</span>
                      </span>
                      <span className={`${styles.classType} ${styles.hideMobile}`}>
                        <span className={styles.classBadge}>
                          {flight.class}
                        </span>
                      </span>
                      <span>
                        <StatusBadge status={flight.status} />
                      </span>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={styles.noResults}
                  >
                    📭 No matching flights found in system.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Info Footer */}
          <div className={styles.boardFooter}>
            <div className={styles.liveIndicator}>
              <span className={styles.liveDot} />
              <span>System Operational — Live Updates Active</span>
            </div>
            <div className={styles.totalStats}>
              Showing {sortedFlights.length} of {flightsData.length} active flights
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
