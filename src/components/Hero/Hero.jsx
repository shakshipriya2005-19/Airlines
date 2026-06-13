import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../Toast/ToastContext';
import styles from './Hero.module.css';

export default function Hero() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [loadingBook, setLoadingBook] = useState(false);
  const [loadingDash, setLoadingDash] = useState(false);

  const handleBookClick = () => {
    if (loadingBook) return;
    setLoadingBook(true);
    showToast('Initializing flight booking system...', 'info');
    setTimeout(() => {
      setLoadingBook(false);
      const el = document.getElementById('search');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        showToast('Flight search portal active!', 'success');
      }
    }, 800);
  };

  const handleDashClick = (e) => {
    e.preventDefault();
    if (loadingDash) return;
    setLoadingDash(true);
    showToast('Loading operations intelligence console...', 'info');
    setTimeout(() => {
      setLoadingDash(false);
      navigate('/dashboard');
      showToast('Operations center loaded.', 'success');
    }, 850);
  };

  return (
    <section className={styles.hero}>
      {/* Animated Background */}
      <div className={styles.bgGradient} />
      <div className={styles.bgGrid} />

      {/* Clouds */}
      <div className={styles.clouds}>
        <div className={`${styles.cloud} ${styles.cloud1}`} />
        <div className={`${styles.cloud} ${styles.cloud2}`} />
        <div className={`${styles.cloud} ${styles.cloud3}`} />
        <div className={`${styles.cloud} ${styles.cloud4}`} />
      </div>

      {/* Flying Plane SVG */}
      <div className={styles.planeWrap}>
        <svg className={styles.plane} viewBox="0 0 120 40" fill="none">
          <path d="M5 20 L70 5 L115 20 L70 22 Z" fill="white" fillOpacity="0.9"/>
          <path d="M40 20 L60 28 L80 20" fill="white" fillOpacity="0.6"/>
          <path d="M70 20 L82 32 L90 20" fill="white" fillOpacity="0.5"/>
          <circle cx="75" cy="18" r="2" fill="#4CC9F0"/>
        </svg>
      </div>

      {/* Stars / Dots */}
      <div className={styles.stars}>
        {[...Array(30)].map((_, i) => (
          <span key={i} className={styles.star} style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 80}%`,
            animationDelay: `${Math.random() * 4}s`,
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
          }} />
        ))}
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* Badge */}
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          ✈ Premium Aviation Experience
        </div>

        <h1 className={styles.title}>
          <span className={styles.titleLine1}>SHAKSHI</span>
          <span className={styles.titleLine2}>AIRLINES</span>
        </h1>

        <p className={styles.tagline}>
          Connecting Cities, Creating Journeys
        </p>

        <p className={styles.description}>
          Experience world-class aviation with unparalleled comfort, safety, and elegance.
          Fly to over <strong>150+ destinations</strong> across the globe.
        </p>

        <div className={styles.actions}>
          <button 
            className={`btn btn-primary ${styles.btnHero} ${loadingBook ? styles.loadingBtn : ''}`} 
            onClick={handleBookClick}
            disabled={loadingBook}
          >
            {loadingBook ? (
              <span className={styles.spinner}>✈</span>
            ) : (
              <span>✈</span>
            )}
            {loadingBook ? 'Initializing...' : 'Book a Flight'}
          </button>
          <a 
            href="/dashboard" 
            className={`btn btn-outline ${styles.btnHero} ${loadingDash ? styles.loadingBtn : ''}`}
            onClick={handleDashClick}
          >
            {loadingDash ? (
              <span className={styles.spinner}>⏳</span>
            ) : (
              <span>📊</span>
            )}
            {loadingDash ? 'Connecting...' : 'View Dashboard'}
          </a>
        </div>

        {/* Stats Row */}
        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>150+</span>
            <span className={styles.statLabel}>Destinations</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>75+</span>
            <span className={styles.statLabel}>Aircraft</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>250K+</span>
            <span className={styles.statLabel}>Passengers</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>98%</span>
            <span className={styles.statLabel}>On-Time Rate</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <span>Scroll to explore</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
