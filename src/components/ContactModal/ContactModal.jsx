import { useState, useEffect } from 'react';
import styles from './ContactModal.module.css';

const CONTACT_INFO = {
  owner: 'SHAKSHI PRIYA',
  phone: '7369056991',
  whatsapp: '7369056991',
  email: 'shakshipriya2005@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shakshi-priya-jha-2614b12b9?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagram: 'shakshi_priya19',
  location: 'Madhubani, Bihar'
};

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);

  // Close modal on escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Listen for open-contact event
  useEffect(() => {
    const handleOpenContact = () => setIsOpen(true);
    window.addEventListener('open-contact', handleOpenContact);
    return () => window.removeEventListener('open-contact', handleOpenContact);
  }, []);

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hello Shakshi Airlines, I would like to get in touch with you.");
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${text}`, '_blank');
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=Shakshi Airlines Inquiry`;
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:+91${CONTACT_INFO.phone}`;
  };

  const handleLinkedInClick = () => {
    window.open(CONTACT_INFO.linkedin, '_blank');
  };

  const handleInstagramClick = () => {
    window.open(`https://instagram.com/${CONTACT_INFO.instagram}`, '_blank');
  };

  return (
    <>
      {/* Floating Contact Button - Bottom Left */}
      <button 
        className={styles.floatingButton} 
        onClick={() => setIsOpen(true)}
        title="Contact Support"
        aria-label="Open contact"
      >
        <span className={styles.icon}>📞</span>
        <span className={styles.tooltip}>Contact Us</span>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsOpen(false)} aria-label="Close modal">×</button>
            
            <div className={styles.modalHeader}>
              <h3>📞 Contact Support Team</h3>
              <p>Reach out via any channel below — we're here 24/7</p>
            </div>

            <div className={styles.modalBody}>
              {/* Contact Channels Grid */}
              <div className={styles.channelsGrid}>
                {/* WhatsApp */}
                <button className={styles.channelCard} onClick={handleWhatsAppClick} title="WhatsApp Support">
                  <div className={styles.channelIconBox}>
                    <span className={styles.channelIcon}>💬</span>
                  </div>
                  <div className={styles.channelInfo}>
                    <span className={styles.channelLabel}>WhatsApp</span>
                    <span className={styles.channelValue}>{CONTACT_INFO.whatsapp}</span>
                    <span className={styles.channelSub}>Quick support</span>
                  </div>
                </button>

                {/* Email */}
                <button className={styles.channelCard} onClick={handleEmailClick} title="Email Support">
                  <div className={styles.channelIconBox}>
                    <span className={styles.channelIcon}>📧</span>
                  </div>
                  <div className={styles.channelInfo}>
                    <span className={styles.channelLabel}>Email</span>
                    <span className={styles.channelValue}>{CONTACT_INFO.email}</span>
                    <span className={styles.channelSub}>Response in 2 hours</span>
                  </div>
                </button>

                {/* Phone */}
                <button className={styles.channelCard} onClick={handlePhoneClick} title="Call Support">
                  <div className={styles.channelIconBox}>
                    <span className={styles.channelIcon}>☎️</span>
                  </div>
                  <div className={styles.channelInfo}>
                    <span className={styles.channelLabel}>Call</span>
                    <span className={styles.channelValue}>+91 {CONTACT_INFO.phone}</span>
                    <span className={styles.channelSub}>24/7 available</span>
                  </div>
                </button>

                {/* LinkedIn */}
                <button className={styles.channelCard} onClick={handleLinkedInClick} title="LinkedIn">
                  <div className={styles.channelIconBox}>
                    <span className={styles.channelIcon}>💼</span>
                  </div>
                  <div className={styles.channelInfo}>
                    <span className={styles.channelLabel}>LinkedIn</span>
                    <span className={styles.channelValue}>Shakshi Priya</span>
                    <span className={styles.channelSub}>Professional profile</span>
                  </div>
                </button>

                {/* Instagram */}
                <button className={styles.channelCard} onClick={handleInstagramClick} title="Instagram">
                  <div className={styles.channelIconBox}>
                    <span className={styles.channelIcon}>📸</span>
                  </div>
                  <div className={styles.channelInfo}>
                    <span className={styles.channelLabel}>Instagram</span>
                    <span className={styles.channelValue}>@{CONTACT_INFO.instagram}</span>
                    <span className={styles.channelSub}>Follow us</span>
                  </div>
                </button>
              </div>

              {/* Owner Card */}
              <div className={styles.ownerSection}>
                <h4 className={styles.ownerTitle}>Founded & Managed By</h4>
                <div className={styles.ownerCard}>
                  <span className={styles.ownerIcon}>👤</span>
                  <div className={styles.ownerDetails}>
                    <div className={styles.ownerName}>{CONTACT_INFO.owner}</div>
                    <div className={styles.ownerLocation}>📍 {CONTACT_INFO.location}</div>
                    <div className={styles.ownerDesc}>Founder & CEO of SHAKSHI AIRLINES</div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <p>© 2026 SHAKSHI AIRLINES. All support channels available 24/7.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
