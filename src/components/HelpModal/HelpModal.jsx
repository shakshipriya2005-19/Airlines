import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './HelpModal.module.css';

const HELP_SECTIONS = [
  {
    key: 'home',
    title: '🏠 Home Platform',
    icon: '🏠',
    content: 'Introduces the SHAKSHI AIRLINES brand. Click the primary "Book a Flight" button to start searching, or click "View Dashboard" to monitor live carrier operations. Explore destinations and client reviews below.'
  },
  {
    key: 'search',
    title: '🔍 Flight Search',
    icon: '🔍',
    content: 'Allows passengers to input travel preferences. Specify your Origin (e.g. Delhi), Destination (e.g. London), Departure Date, optional Return Date, number of Passengers (1-9), and Cabin Class (Economy, Premium Economy, Business, First Class) to view active matching flights.'
  },
  {
    key: 'booking',
    title: '🎫 Booking Wizard',
    icon: '🎫',
    content: 'A comprehensive 5-step checkout system. Step 1: Select flight. Step 2: Input passenger details (name, email, phone, passport). Step 3: Pick a seat on the interactive plane layout. Step 4: Review mock taxes/fees and confirm mock credit checkout. Step 5: Receive your dynamic boarding pass ticket with PNR.'
  },
  {
    key: 'dashboard',
    title: '📊 Operations Dashboard',
    icon: '📊',
    content: 'The core administration panel. View real-time calculations for on-time rates, active flight metrics, and passenger counts. Go to "Manage Flights" to manually trigger flight delays, boarding gates, landed states, or cancel routes. Go to "Schedule Flight" to add a new route.'
  },
  {
    key: 'arrivals',
    title: '🛬 Live Arrivals',
    icon: '🛬',
    content: 'FIDS screen displaying incoming air traffic. Displays Flight IDs, Origin cities, Scheduled Arrival times, Assigned Gates, and Status Badges. Updates live and supports searching by flight code or city.'
  },
  {
    key: 'departures',
    title: '🛫 Live Departures',
    icon: '🛫',
    content: 'FIDS screen displaying outgoing flights. Lists Flight IDs, Destination cities, Scheduled Departure times, Assigned Gates, Cabin Classes, and Statuses (On Time, Delayed, Boarding, Cancelled).'
  },
  {
    key: 'contact',
    title: '✉ Contact Services',
    icon: '✉',
    content: 'Fill out our secure contact form to send questions to customer support. Submissions are saved to local database storage for demonstration. You can also chat directly with Shakshi Priya via WhatsApp support.'
  }
];

export default function HelpModal() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [activeAcc, setActiveAcc] = useState(null);

  // Close help modal on escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleAccordion = (key) => {
    setActiveAcc(activeAcc === key ? null : key);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent("Hello Shakshi Airlines, I would like to know more about flight booking services.");
    window.open(`https://wa.me/917369056991?text=${text}`, '_blank');
  };

  const handleOpenHelpCenter = () => {
    setIsOpen(false);
    navigate('/help');
  };

  return (
    <>
      {/* Floating Action Button - Glassmorphism, Bottom Right */}
      <button 
        className={styles.floatingButton} 
        onClick={() => setIsOpen(true)}
        title="Help Documentation"
        aria-label="Open help center"
      >
        <span className={styles.icon}>❓</span>
        <span className={styles.tooltip}>Help Center</span>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsOpen(false)} aria-label="Close modal">×</button>
            
            <div className={styles.modalHeader}>
              <h3>❓ SHAKSHI AIRLINES Help & Support</h3>
              <p>Access our comprehensive Help Center with guides, FAQs, and support options</p>
            </div>

            <div className={styles.modalBody}>
              <div style={{ textAlign: 'center', padding: 'var(--space-lg)', background: 'linear-gradient(135deg, rgba(58,134,255,0.08), rgba(76,201,240,0.06))', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(58,134,255,0.15)' }}>
                <p style={{ marginBottom: 'var(--space-lg)', color: 'var(--color-text)', fontSize: '0.95rem' }}>
                  🌟 Open our full <strong>Help & Support Center</strong> for:
                </p>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: 'var(--space-lg)', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                  <li style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>✈ Search help articles and guides</li>
                  <li style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>📖 Step-by-step tutorials</li>
                  <li style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>🎯 Flight status explanations</li>
                  <li style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>📊 Dashboard guide</li>
                  <li style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>📞 Direct contact channels</li>
                </ul>
                <button 
                  className="btn btn-primary" 
                  onClick={handleOpenHelpCenter}
                  style={{ width: '100%', justifyContent: 'center', marginBottom: 'var(--space-md)' }}
                >
                  📖 Open Help Center
                </button>
              </div>

              {/* WhatsApp Help CTA */}
              <div className={styles.whatsappBox}>
                <div className={styles.whatsappInfo}>
                  <span className={styles.waIcon}>💬</span>
                  <div>
                    <h5>Need Live Support?</h5>
                    <p>Chat directly with SHAKSHI PRIYA on WhatsApp (+91 73690 56991)</p>
                  </div>
                </div>
                <button className={styles.whatsappBtn} onClick={handleWhatsAppRedirect}>
                  <span className={styles.btnWaIcon}>💬</span> Contact via WhatsApp
                </button>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <p>© 2026 SHAKSHI AIRLINES. Help documentation for academic presentation.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
