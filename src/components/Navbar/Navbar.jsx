import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'Home', to: '/', hash: '' },
  { label: 'Flights', to: '/flights', hash: '' },
  { label: 'Dashboard', to: '/dashboard', hash: '' },
  { label: 'Booking', to: '/booking', hash: '' },
  { label: 'Help', to: '/help', hash: '' },
  { label: 'Contact', action: 'open-contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNav = (link, e) => {
    if (link.action === 'open-contact') {
      e.preventDefault();
      setMenuOpen(false);
      window.dispatchEvent(new CustomEvent('open-contact'));
    } else if (link.hash) {
      e.preventDefault();
      setMenuOpen(false);
      if (location.pathname !== '/') {
        window.location.href = link.to;
        return;
      }
      const el = document.getElementById(link.hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="url(#lgrd)" />
              <path d="M8 22L20 10L32 22M16 22L20 14L24 22" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 28h20M14 32h12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <defs>
                <linearGradient id="lgrd" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3A86FF" />
                  <stop offset="1" stopColor="#4CC9F0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoMain}>SHAKSHI</span>
            <span className={styles.logoSub}>AIRLINES</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className={styles.links}>
          {navLinks.map(link => (
            <li key={link.label}>
              {link.action ? (
                <button
                  className={styles.navLink}
                  onClick={(e) => handleNav(link, e)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}
                >
                  {link.label}
                </button>
              ) : link.hash ? (
                <a href={link.to} className={styles.navLink} onClick={(e) => handleNav(link, e)}>
                  {link.label}
                </a>
              ) : (
                <Link
                  to={link.to}
                  className={`${styles.navLink} ${location.pathname === link.to ? styles.active : ''}`}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link to="/booking" className={`btn btn-primary ${styles.ctaBtn} hide-mobile`}>
          ✈ Book Now
        </Link>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} hide-desktop`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? styles.barOpen : ''}></span>
          <span className={menuOpen ? styles.barOpen : ''}></span>
          <span className={menuOpen ? styles.barOpen : ''}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        {navLinks.map(link => (
          <div key={link.label}>
            {link.action ? (
              <button
                className={styles.mobileLink}
                onClick={(e) => handleNav(link, e)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', width: '100%', textAlign: 'left' }}
              >
                {link.label}
              </button>
            ) : link.hash ? (
              <a href={link.to} className={styles.mobileLink} onClick={(e) => handleNav(link, e)}>
                {link.label}
              </a>
            ) : (
              <Link to={link.to} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            )}
          </div>
        ))}
        <Link to="/booking" className={`btn btn-primary ${styles.mobileCta}`} onClick={() => setMenuOpen(false)}>
          ✈ Book Now
        </Link>
      </div>
    </nav>
  );
}
