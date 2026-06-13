import styles from './Testimonials.module.css';

const reviews = [
  { name: 'Arjun Mehta', role: 'Business Traveler', rating: 5, text: 'SHAKSHI AIRLINES exceeded all my expectations. The business class experience was world-class — impeccable service, gourmet meals, and the lie-flat seats made my 10-hour journey feel effortless.', route: 'Delhi → London' },
  { name: 'Priya Sharma', role: 'Frequent Flyer', rating: 5, text: 'I fly every week for work and SHAKSHI AIRLINES is my first choice. The punctuality is outstanding — I have never missed a connecting flight. The cabin crew is genuinely warm and professional.', route: 'Mumbai → Dubai' },
  { name: 'Rahul Verma', role: 'Family Traveler', rating: 5, text: "Traveled with my family including two young children. The crew was so helpful and patient. The kids' meals were a hit and we arrived refreshed. Will definitely fly again!", route: 'Chennai → Singapore' },
  { name: 'Anika Patel', role: 'Solo Explorer', rating: 5, text: 'Booked last minute for my Tokyo trip and the online booking was seamless. Seat selection was easy, check-in was smooth, and the flight was comfortable throughout. Highly recommend!', route: 'Bangalore → Tokyo' },
  { name: 'Vikram Singh', role: 'Corporate Executive', rating: 5, text: 'The First Class cabin is truly a flying hotel. White glove service, champagne on arrival, and the suite privacy made the 16-hour flight to New York an absolute pleasure.', route: 'Delhi → New York' },
  { name: 'Sunita Rao', role: 'Honeymoon Traveler', rating: 5, text: 'Our honeymoon began the moment we boarded! The crew arranged a special surprise, the cabin was beautifully maintained, and Paris arrival was right on time. Perfect start to our journey!', route: 'Kolkata → Paris' },
];

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className="container">
        <div className="section-header">
          <p className={styles.label}>⭐ TRAVELER STORIES</p>
          <h2 className="section-title">What Our <span className="title-accent">Passengers Say</span></h2>
          <div className="divider" />
          <p className="section-subtitle">Real experiences from real travelers who flew with SHAKSHI AIRLINES</p>
        </div>
        <div className={styles.grid}>
          {reviews.map((r, i) => (
            <div key={r.name} className={styles.card} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={styles.stars}>
                {'★'.repeat(r.rating)}
              </div>
              <p className={styles.text}>"{r.text}"</p>
              <div className={styles.footer}>
                <div className={styles.avatar}>
                  {r.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className={styles.info}>
                  <span className={styles.name}>{r.name}</span>
                  <span className={styles.role}>{r.role}</span>
                  <span className={styles.route}>✈ {r.route}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
