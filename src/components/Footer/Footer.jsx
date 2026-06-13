import { Link, useNavigate } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  const navigate = useNavigate();

  const scrollToContact = () => {
    navigate('/');
    // small delay to allow route change, then scroll to contact section
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const openInfoModal = (accIndex) => {
    window.dispatchEvent(new CustomEvent('open-info', { detail: { accIndex } }));
  };
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className="container">
          <div className={styles.grid}>
            {/* Brand */}
            <div className={styles.brand}>
              <div className={styles.logo}>
                <svg viewBox="0 0 40 40" fill="none" width="36" height="36">
                  <circle cx="20" cy="20" r="20" fill="url(#fgrd)" />
                  <path d="M8 22L20 10L32 22M16 22L20 14L24 22" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10 28h20M14 32h12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="fgrd" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#3A86FF" />
                      <stop offset="1" stopColor="#4CC9F0" />
                    </linearGradient>
                  </defs>
                </svg>
                <div>
                  <div className={styles.logoName}>SHAKSHI AIRLINES</div>
                  <div className={styles.logoTagline}>Connecting Cities, Creating Journeys</div>
                </div>
              </div>
              <p className={styles.brandDesc}>
                A world-class airline dedicated to exceptional travel experiences.
                Flying to 150+ destinations across 6 continents with safety, comfort, and elegance.
              </p>
              <div className={styles.owner}>
                <span className={styles.ownerLabel}>Founded by</span>
                <span className={styles.ownerName}>✨ SHAKSHI PRIYA</span>
              </div>
              {/* Social Icons */}
              <div className={styles.socials}>
                {['🐦', '📘', '📸', '▶', '💼'].map((icon, i) => (
                  <button key={i} className={styles.socialBtn} onClick={scrollToContact} aria-label={`Open contact - social ${i}`}>{icon}</button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Quick Links</h4>
              <ul className={styles.links}>
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Book a Flight', to: '/booking' },
                  { label: 'Flight Status', to: '/flights' },
                  { label: 'Dashboard', to: '/dashboard' },
                  { label: 'Destinations', to: '/#destinations' },
                ].map(l => (
                  <li key={l.label}><Link to={l.to} className={styles.link}>{l.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Services</h4>
              <ul className={styles.links}>
                {['Online Check-in', 'Baggage Policy', 'Meal Preferences', 'Special Assistance', 'Loyalty Program', 'Travel Insurance'].map((s, idx) => (
                  <li key={s}><button className={styles.link} onClick={() => openInfoModal()}>{s}</button></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Contact</h4>
              <div className={styles.contactList}>
                <div className={styles.contactItem}><span>📧</span> support@shakshiairlines.com</div>
                <div className={styles.contactItem}><span>📞</span> +91 1800-SHAKSHI</div>
                <div className={styles.contactItem}><span>🏢</span> SHAKSHI Tower, Aerocity, New Delhi</div>
                <div className={styles.contactItem}><span>⏰</span> 24/7 Support Available</div>
              </div>
              <div className={styles.certBadge}>
                <span>🛡</span>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'white' }}>DGCA Certified</div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)' }}>Safety Rating: 5★</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <span>© 2026 SHAKSHI AIRLINES. All rights reserved. Built with ❤ by SHAKSHI PRIYA</span>
              <div className={styles.bottomLinks}>
              <button onClick={() => openInfoModal()} className={styles.link}>Privacy Policy</button>
              <button onClick={() => openInfoModal()} className={styles.link}>Terms of Service</button>
              <button onClick={() => openInfoModal()} className={styles.link}>Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
