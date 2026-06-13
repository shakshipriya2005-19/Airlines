import { useState, useEffect } from 'react';
import styles from './InfoModal.module.css';

const ACCORDION_DATA = [
  {
    title: '🏠 Home',
    desc: 'Overview of the platform landing area, primary calls-to-action, and quick access points.',
    features: [
      'Hero banner with primary CTAs (Book a Flight, View Dashboard)',
      'Flight search anchor for quick access',
      'Highlights: Top destinations, testimonials, contact section'
    ]
  },
  {
    title: '🔍 Flight Search',
    desc: 'The flight search widget lets users find available flights by origin, destination, dates, passengers, and class.',
    features: [
      'Origin & destination selectors with validation',
      'Date pickers with min-date constraints',
      'Passenger counter (1–9) and class selector',
      'Search launches the flight results / booking popup'
    ]
  },
  {
    title: '📊 Dashboard',
    desc: 'Operational console showing analytics, live flight logs, and tools to manage flight states for demonstrations.',
    features: [
      'Analytics: totals, charts and live KPIs',
      'Manage flights: delay, board, land, cancel actions',
      'Schedule new flights with the schedule form'
    ]
  },
  {
    title: '🛬 Arrivals',
    desc: 'Arrival Board (FIDS) displays incoming flights with times, origin, gate, and status badges for monitoring.',
    features: [
      'Flight ID, origin airport code and city',
      'Scheduled arrival time and gate',
      'Status badges (On Time, Delayed, Landed, Cancelled)'
    ]
  },
  {
    title: '🛫 Departures',
    desc: 'Departure Board (FIDS) shows outbound flights, destinations, departure times, gates and class information.',
    features: [
      'Flight ID, destination airport code and city',
      'Scheduled departure time and gate',
      'Class information and status badges'
    ]
  },
  {
    title: '🎫 Booking System',
    desc: 'A multi-step booking flow that simulates flight selection, passenger entry, seat selection and mock payment.',
    features: [
      'Select a flight from results or sample data',
      'Enter passenger details with basic validation',
      'Interactive seat map with available/occupied seats',
      'Mock payment and generated digital boarding pass'
    ]
  },
  {
    title: '✉ Contact',
    desc: 'How to reach support and use the contact form for inquiries or feedback.',
    features: [
      'Email and phone support details',
      'Contact form on the Home page (demo submission)',
      'WhatsApp quick contact via Help modal'
    ]
  }
];

const WORKFLOW_STEPS = [
  { step: '1', label: 'Search Flight', icon: '🔍' },
  { step: '2', label: 'Select Flight', icon: '✈' },
  { step: '3', label: 'Choose Seat', icon: '💺' },
  { step: '4', label: 'Enter Passenger Details', icon: '👤' },
  { step: '5', label: 'Confirm Booking', icon: '💳' },
  { step: '6', label: 'Generate Ticket', icon: '🎫' },
  { step: '7', label: 'Receive Booking Reference', icon: '📄' }
];

const TECHS = [
  { name: 'React', logo: '⚛', desc: 'Declarative component-driven UI architecture', color: '#61dafb' },
  { name: 'Vite', logo: '⚡', desc: 'Ultra-fast HMR and bundle compilation tools', color: '#646cff' },
  { name: 'JavaScript', logo: 'JS', desc: 'Client-side application logic and validation', color: '#f7df1e' },
  { name: 'JSON Database', logo: '📂', desc: 'File-based database storing flight details', color: '#ff6b6b' },
  { name: 'CSS', logo: '🎨', desc: 'Scoped visual modules and responsive variables', color: '#1572b6' },
  { name: 'Netlify', logo: '☁', desc: 'Cloud hosting platform and Git integration', color: '#00c8c8' }
];

export default function InfoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeAcc, setActiveAcc] = useState(null);

  // Close modal on escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const handler = (e) => {
      setIsOpen(true);
      if (e?.detail?.accIndex !== undefined) {
        setActiveAcc(e.detail.accIndex);
      }
    };
    window.addEventListener('open-info', handler);
    
    // Proper cleanup
    return () => {
      window.removeEventListener('open-info', handler);
    };
  }, []); // Safe: no state dependencies, handler is fresh each time

  const toggleAccordion = (index) => {
    setActiveAcc(activeAcc === index ? null : index);
  };

  return (
    <>
      {/* Floating Action Button - Glassmorphism, Bottom Left */}
      <button 
        className={styles.floatingButton} 
        onClick={() => setIsOpen(true)}
        title="Project Info"
        aria-label="Open project information"
      >
        <span className={styles.icon}>ℹ</span>
        <span className={styles.tooltip}>Project Details</span>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsOpen(false)} aria-label="Close modal">×</button>
            
            <div className={styles.modalHeader}>
              <h3>ℹ SHAKSHI AIRLINES Platform Details</h3>
              <p>Airline Management and Booking Demonstration Platform</p>
            </div>

            <div className={styles.modalBody}>
              {/* Project Meta */}
              <div className={styles.section}>
                <h4>Project Overview</h4>
                <div className={styles.metaGrid}>
                  <div className={styles.metaItem}><strong>Project Name:</strong> <span>SHAKSHI AIRLINES</span></div>
                  <div className={styles.metaItem}><strong>Founder & Owner:</strong> <span>SHAKSHI PRIYA</span></div>
                  <div className={styles.metaItem}><strong>Type:</strong> <span>Academic Demonstration Platform</span></div>
                  <div className={styles.metaItem}><strong>Hosting Status:</strong> <span>Netlify Continuous Integration</span></div>
                </div>
                <p className={styles.purposeText}>
                  <strong>Purpose:</strong> This platform demonstrates modern airline booking operations, flight management systems, dashboard analytics, arrival/departure monitoring, and passenger booking workflows.
                </p>
              </div>

              {/* Workflow Diagram */}
              <div className={styles.section}>
                <h4>User Journey Workflow</h4>
                <div className={styles.workflowContainer}>
                  {WORKFLOW_STEPS.map((w, index) => (
                    <div key={w.step} className={styles.workflowStepWrapper}>
                      <div className={styles.workflowStep}>
                        <span className={styles.workflowIcon}>{w.icon}</span>
                        <span className={styles.workflowStepNum}>{w.step}</span>
                        <span className={styles.workflowLabel}>{w.label}</span>
                      </div>
                      {index < WORKFLOW_STEPS.length - 1 && (
                        <div className={styles.workflowArrow}>➔</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Feature Guide Accordion */}
              <div className={styles.section}>
                <h4>Complete Feature Guide</h4>
                <div className={styles.accordionContainer}>
                  {ACCORDION_DATA.map((acc, index) => {
                    const isActive = activeAcc === index;
                    return (
                      <div key={acc.title} className={styles.accordionItem}>
                            <button 
                              id={`acc-btn-${index}`}
                              aria-controls={`acc-panel-${index}`}
                              aria-expanded={isActive}
                              className={`${styles.accordionTitle} ${isActive ? styles.accordionActive : ''}`}
                              onClick={() => toggleAccordion(index)}
                            >
                              <span>{acc.title}</span>
                              <span className={styles.accordionArrow}>{isActive ? '▲' : '▼'}</span>
                            </button>
                            <div id={`acc-panel-${index}`} role="region" aria-labelledby={`acc-btn-${index}`} className={`${styles.accordionContent} ${isActive ? styles.accordionShow : ''}`}>
                              <p className={styles.accordionDesc}>{acc.desc}</p>
                              <ul className={styles.featureList}>
                                {acc.features.map((f, i) => <li key={i}>{f}</li>)}
                              </ul>
                            </div>
                          </div>
                    );
                  })}
                </div>
              </div>

              {/* Technology Stack cards */}
              <div className={styles.section}>
                <h4>Technology Stack</h4>
                <div className={styles.techGrid}>
                  {TECHS.map((tech) => (
                    <div key={tech.name} className={styles.techCard} style={{ '--tech-color': tech.color }}>
                      <div className={styles.techHeader}>
                        <span className={styles.techLogo}>{tech.logo}</span>
                        <h5>{tech.name}</h5>
                      </div>
                      <p className={styles.techDesc}>{tech.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <p>© 2026 SHAKSHI AIRLINES. Designed & Coded by <strong>SHAKSHI PRIYA</strong></p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
