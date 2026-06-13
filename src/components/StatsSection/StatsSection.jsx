import styles from './StatsSection.module.css';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const stats = [
  { num: 5000, suffix: '+', label: 'Flights Served', icon: '✈', desc: 'Completed routes globally' },
  { num: 250000, suffix: '+', label: 'Passengers', icon: '👥', desc: 'Happy travelers worldwide' },
  { num: 150, suffix: '+', label: 'Destinations', icon: '🌍', desc: 'Cities across 6 continents' },
  { num: 75, suffix: '+', label: 'Aircraft', icon: '🛩', desc: 'Modern fleet in operation' },
  { num: 98, suffix: '%', label: 'On-Time Rate', icon: '⏱', desc: 'Industry-leading punctuality' },
  { num: 24, suffix: '/7', label: 'Support', icon: '🎧', desc: 'Always here to assist you' },
];

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.bgShape1} />
      <div className={styles.bgShape2} />
      <div className="container">
        <div className="section-header">
          <p className={styles.label}>📈 BY THE NUMBERS</p>
          <h2 className="section-title" style={{ color: 'white' }}>
            Trusted by <span style={{ background: 'linear-gradient(135deg,#3A86FF,#4CC9F0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Millions</span>
          </h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Our numbers tell the story of excellence in aviation
          </p>
        </div>

        <div className={styles.grid}>
          {stats.map((s, i) => (
            <div key={s.label} className={styles.card} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={styles.icon}>{s.icon}</div>
              <div className={styles.number}>
                {inView && (
                  <CountUp
                    end={s.num}
                    duration={2.5}
                    separator=","
                    delay={i * 0.15}
                  />
                )}
                <span className={styles.suffix}>{s.suffix}</span>
              </div>
              <div className={styles.label2}>{s.label}</div>
              <div className={styles.desc}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
