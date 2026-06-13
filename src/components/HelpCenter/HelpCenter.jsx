import { useState } from 'react';
import styles from './HelpCenter.module.css';

const POPULAR_TOPICS = [
  {
    icon: '✈️',
    title: 'Flight Booking',
    desc: 'How to search and book flights',
    detailed: 'The Flight Booking feature allows you to search for available flights based on your travel preferences. Enter your origin city, destination city, departure date, and number of passengers to see all available options. You can filter by cabin class (Economy, Business, First Class) and round-trip/one-way. Select your preferred flight and proceed to the booking wizard to enter passenger details, select seats, and complete payment.'
  },
  {
    icon: '🎫',
    title: 'Ticket Generation',
    desc: 'Get your boarding pass',
    detailed: 'After completing your booking, your digital boarding pass is automatically generated with your booking reference (PNR). The ticket contains your flight details, passenger information, seat assignment, gate number, and boarding time. You can view your ticket anytime from the Flights page by searching for your booking reference. Print or save the PDF for airport check-in.'
  },
  {
    icon: '🛫',
    title: 'Arrivals',
    desc: 'Track incoming flights',
    detailed: 'The Arrivals board displays all incoming flights in real-time. View flight number, origin city, scheduled arrival time, assigned gate, and current status (On Time, Delayed, Boarding, Cancelled, or Landed). The board updates automatically as flights progress. You can search for specific flights by code or city to quickly find your information. The Arrivals section helps passengers and staff track inbound traffic.'
  },
  {
    icon: '🛬',
    title: 'Departures',
    desc: 'Monitor outgoing flights',
    detailed: 'The Departures board shows all outgoing flights with real-time updates. Each flight displays its code, destination, scheduled departure time, assigned gate, cabin class, and status. Passengers can search for their flights and monitor any delays or boarding announcements. This board is essential for tracking departing flights and ensuring timely check-in at your assigned gate.'
  },
  {
    icon: '📊',
    title: 'Dashboard',
    desc: 'Manage airline operations',
    detailed: 'The Dashboard is the operations hub for managing airline flights. View key metrics like total flights, today\'s flights, passenger count, load factor, on-time rate, and delay rate. The Manage tab lets you update flight statuses (delay, board, land, or cancel flights). The Schedule tab allows you to add new flights to the system. All changes are reflected instantly across the platform.'
  },
  {
    icon: '👤',
    title: 'Passenger Info',
    desc: 'Update passenger details',
    detailed: 'When booking a flight, you must enter passenger details including full name, email address, phone number, and passport information. This information is used for ticketing, check-in, and communication. Ensure all details match your travel documents. In a production system, passengers can update their profiles before their flight departs.'
  },
  {
    icon: '💺',
    title: 'Seat Selection',
    desc: 'Choose your preferred seat',
    detailed: 'During booking, select your preferred seat from the interactive seat map. The map shows all available seats (green), occupied seats (red), and currently selected seats (blue). You can choose window, middle, or aisle seats based on preference. Seat selection is customizable based on availability for your flight. Premium seats in Business Class offer more legroom.'
  },
  {
    icon: '📞',
    title: 'Contact Support',
    desc: 'Reach out to our team',
    detailed: 'Need help? SHAKSHI AIRLINES offers 24/7 customer support through multiple channels: WhatsApp (+91 7369056991), Email (shakshipriya2005@gmail.com), Phone (+91 7369056991), or social media (Instagram: @shakshi_priya19, LinkedIn: Shakshi Priya). Our support team is available to assist with bookings, cancellations, refunds, and general inquiries.'
  },
];

const HOW_TO_GUIDES = [
  {
    title: 'How to Book a Flight',
    icon: '📖',
    steps: [
      { num: '1', text: 'Navigate to the Home page or click "Book a Flight"' },
      { num: '2', text: 'Scroll to Flight Search section' },
      { num: '3', text: 'Select your Origin city' },
      { num: '4', text: 'Select your Destination city' },
      { num: '5', text: 'Pick your departure date' },
      { num: '6', text: 'Optionally select a return date (round trip)' },
      { num: '7', text: 'Choose number of passengers (1-9)' },
      { num: '8', text: 'Select travel class (Economy, Business, etc.)' },
      { num: '9', text: 'Click "🔍 Search Flights"' },
      { num: '10', text: 'Select a flight and click "Continue Booking"' },
      { num: '11', text: 'Enter passenger details and select seat' },
      { num: '12', text: 'Review and confirm booking' },
      { num: '13', text: 'Receive your digital boarding pass' },
    ]
  },
  {
    title: 'Flight Status Guide',
    icon: '🎯',
    steps: [
      { num: '🟢', text: 'On Time — Flight is operating on schedule' },
      { num: '🟡', text: 'Delayed — Flight has been delayed from original schedule' },
      { num: '🔵', text: 'Boarding — Flight is boarding passengers at gate' },
      { num: '🔴', text: 'Cancelled — Flight has been cancelled' },
      { num: '⚪', text: 'Landed — Flight has successfully arrived' },
    ]
  },
  {
    title: 'Dashboard Guide',
    icon: '📊',
    steps: [
      { num: 'A', text: 'Total Flights — Shows total flights in the system' },
      { num: 'B', text: 'Today\'s Flights — Active flights scheduled for today' },
      { num: 'C', text: 'Passengers — Total passenger count across flights' },
      { num: 'D', text: 'Load Factor — Percentage of seats filled' },
      { num: 'E', text: 'On-Time Rate — Percentage of on-time flights' },
      { num: 'F', text: 'Delay Rate — Percentage of delayed flights' },
      { num: 'G', text: 'Aircraft Fleet — Total aircraft in operation' },
      { num: 'H', text: 'Manage Tab — Update flight status (delay, board, land, cancel)' },
      { num: 'I', text: 'Schedule Tab — Add new flights to the system' },
    ]
  },
];

const FLIGHT_STATUSES = [
  { icon: '🟢', title: 'On Time', color: '#10b981', desc: 'Flight is operating on schedule with no delays' },
  { icon: '🟡', title: 'Delayed', color: '#f59e0b', desc: 'Flight departure has been delayed' },
  { icon: '🔵', title: 'Boarding', color: '#3A86FF', desc: 'Boarding is in progress, passengers boarding now' },
  { icon: '🔴', title: 'Cancelled', color: '#ef4444', desc: 'Flight has been cancelled' },
  { icon: '⚪', title: 'Landed', color: '#6366f1', desc: 'Flight has successfully landed at destination' },
];

const CONTACT_INFO = {
  owner: 'SHAKSHI PRIYA',
  phone: '7369056991',
  whatsapp: '7369056991',
  email: 'shakshipriya2005@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shakshi-priya-jha-2614b12b9?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagram: 'shakshi_priya19',
  location: 'Madhubani, Bihar'
};

export default function HelpCenter() {
  const [search, setSearch] = useState('');
  const [expandedGuide, setExpandedGuide] = useState(null);
  const [expandedStatus, setExpandedStatus] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);

  // Filter guides and topics based on search
  const filteredTopics = POPULAR_TOPICS.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.desc.toLowerCase().includes(search.toLowerCase())
  );

  const filteredGuides = HOW_TO_GUIDES.filter(g =>
    g.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredStatuses = FLIGHT_STATUSES.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(`Hello Shakshi Airlines Support, I need assistance with my flight booking.`);
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${text}`, '_blank');
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=Shakshi Airlines Support Request`;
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
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Help & Support Center</h1>
          <p className={styles.subtitle}>Find answers, guides, and support for SHAKSHI AIRLINES</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className={styles.searchSection}>
        <div className={styles.searchWrapper}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search help articles, guides, topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
          {search && (
            <button
              className={styles.clearBtn}
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
        {search && (
          <div className={styles.searchResults}>
            Found <strong>{filteredTopics.length + filteredGuides.length + filteredStatuses.length}</strong> results for "{search}"
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Popular Topics */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Popular Topics</h2>
          <div className={styles.topicsGrid}>
            {(search ? filteredTopics : POPULAR_TOPICS).map((topic, idx) => (
              <button
                key={idx}
                className={`${styles.topicCard} ${selectedTopic?.title === topic.title ? styles.topicActive : ''}`}
                onClick={() => setSelectedTopic(selectedTopic?.title === topic.title ? null : topic)}
              >
                <div className={styles.topicIcon}>{topic.icon}</div>
                <h3 className={styles.topicTitle}>{topic.title}</h3>
                <p className={styles.topicDesc}>{topic.desc}</p>
              </button>
            ))}
          </div>

          {/* Topic Detail Panel */}
          {selectedTopic && (
            <div className={styles.topicDetailPanel}>
              <div className={styles.topicDetailHeader}>
                <div className={styles.topicDetailTitle}>
                  <span className={styles.topicDetailIcon}>{selectedTopic.icon}</span>
                  <h3>{selectedTopic.title}</h3>
                </div>
                <button
                  className={styles.closeTopicBtn}
                  onClick={() => setSelectedTopic(null)}
                  aria-label="Close topic details"
                >
                  ✕
                </button>
              </div>
              <div className={styles.topicDetailContent}>
                <p>{selectedTopic.detailed}</p>
              </div>
            </div>
          )}
        </section>

        {/* How To Use The Website */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How To Use The Website</h2>
          <div className={styles.guidesContainer}>
            {(search ? filteredGuides : HOW_TO_GUIDES).map((guide, idx) => (
              <div key={idx} className={styles.guideItem}>
                <button
                  className={`${styles.guideHeader} ${expandedGuide === idx ? styles.expanded : ''}`}
                  onClick={() => setExpandedGuide(expandedGuide === idx ? null : idx)}
                  aria-expanded={expandedGuide === idx}
                >
                  <span className={styles.guideIcon}>{guide.icon}</span>
                  <span className={styles.guideTitle}>{guide.title}</span>
                  <span className={styles.guideArrow}>{expandedGuide === idx ? '▲' : '▼'}</span>
                </button>
                <div className={`${styles.guideContent} ${expandedGuide === idx ? styles.show : ''}`}>
                  <ol className={styles.stepsList}>
                    {guide.steps.map((step, stepIdx) => (
                      <li key={stepIdx} className={styles.step}>
                        <span className={styles.stepNum}>{step.num}</span>
                        <span className={styles.stepText}>{step.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Flight Status Guide */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Flight Status Guide</h2>
          <div className={styles.statusGrid}>
            {(search ? filteredStatuses : FLIGHT_STATUSES).map((status, idx) => (
              <div
                key={idx}
                className={styles.statusCard}
                style={{ borderTopColor: status.color }}
                onClick={() => setExpandedStatus(expandedStatus === idx ? null : idx)}
              >
                <div className={styles.statusIcon}>{status.icon}</div>
                <h3 className={styles.statusTitle}>{status.title}</h3>
                <div className={`${styles.statusDesc} ${expandedStatus === idx ? styles.show : ''}`}>
                  {status.desc}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form CTA */}
        <section className={styles.section}>
          <div className={styles.formCta}>
            <h2>Still Have Questions?</h2>
            <p>Fill out our contact form on the Home page and we'll get back to you within 2 hours</p>
            <a href="/#contact" className={`btn btn-primary ${styles.ctaBtn}`}>
              Go to Contact Form →
            </a>
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <p>© 2026 SHAKSHI AIRLINES. All support channels available 24/7.</p>
      </div>
    </div>
  );
}
