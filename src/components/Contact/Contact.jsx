import styles from './Contact.module.css';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been saved. We will contact you within 2 hours.');
  };

  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <div className="section-header">
          <p className={styles.label}>📞 GET IN TOUCH</p>
          <h2 className="section-title">Contact <span className="title-accent">Us</span></h2>
          <div className="divider" />
          <p className="section-subtitle">We're available 24/7 to assist with your travel needs</p>
        </div>

        <div className={styles.grid}>
          {/* Contact Info */}
          <div className={styles.infoCard}>
            <h3 className={styles.infoTitle}>Reach Us</h3>
            <div className={styles.infoList}>
              {[
                { icon: '📧', label: 'Email', value: 'shakshipriya2005@gmail.com', sub: 'Response within 2 hours' },
                { icon: '📞', label: 'Phone', value: '+91 7369056991', sub: '24/7 Customer Support' },
                { icon: '💬', label: 'WhatsApp', value: '+91 7369056991', sub: 'Quick support via WhatsApp' },
                { icon: '📍', label: 'Location', value: 'Madhubani, Bihar', sub: 'Founded & Managed by SHAKSHI PRIYA' },
              ].map(c => (
                <div key={c.label} className={styles.contactItem}>
                  <div className={styles.contactIcon}>{c.icon}</div>
                  <div>
                    <span className={styles.contactLabel}>{c.label}</span>
                    <span className={styles.contactValue}>{c.value}</span>
                    <span className={styles.contactSub}>{c.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Office Hours */}
            <div className={styles.hoursBox}>
              <h4 className={styles.hoursTitle}>Office Hours</h4>
              <div className={styles.hours}>
                <span>Mon – Fri</span><span>08:00 – 22:00 IST</span>
                <span>Saturday</span><span>09:00 – 18:00 IST</span>
                <span>Sunday</span><span>Emergency Only</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className={styles.form} onSubmit={handleSubmit}>
            <h3 className={styles.formTitle}>Send a Message</h3>
            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label>Full Name</label>
                <input type="text" placeholder="Your full name" required />
              </div>
              <div className={styles.field}>
                <label>Email Address</label>
                <input type="email" placeholder="you@email.com" required />
              </div>
              <div className={styles.field}>
                <label>Phone</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className={styles.field}>
                <label>Subject</label>
                <select>
                  <option>Booking Inquiry</option>
                  <option>Flight Status</option>
                  <option>Baggage Claim</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className={styles.field} style={{ gridColumn: '1/-1' }}>
              <label>Message</label>
              <textarea rows={4} placeholder="How can we help you?" required />
            </div>
            <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
              Send Message ✈
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
