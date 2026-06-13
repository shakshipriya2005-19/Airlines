import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import SeatSelection from '../SeatSelection/SeatSelection';
import styles from './BookingSystem.module.css';

const STEPS = ['Select Flight', 'Passenger Details', 'Seat Selection', 'Payment', 'Confirmation'];

function generateId(prefix) {
  return prefix + Math.random().toString(36).substring(2, 8).toUpperCase();
}

import flightsData from '../../data/flights.json';

export default function BookingSystem() {
  const location = useLocation();
  const preselected = location.state?.flight || null;

  const [step, setStep] = useState(preselected ? 1 : 0);
  const [selectedFlight, setSelectedFlight] = useState(preselected);
  const [selectedSeat, setSelectedSeat] = useState('');
  const [passenger, setPassenger] = useState({ name: '', email: '', phone: '', dob: '', passport: '' });
  const [paymentDone, setPaymentDone] = useState(false);
  const [booking, setBooking] = useState(null);

  const handlePassengerChange = (e) => {
    setPassenger(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleConfirmPayment = () => {
    setPaymentDone(true);
    const b = {
      bookingId: generateId('BK'),
      ticketNumber: generateId('TK'),
      pnr: generateId('PNR'),
      flight: selectedFlight,
      passenger,
      seat: selectedSeat,
      date: new Date().toLocaleDateString(),
    };
    setBooking(b);
    setStep(4);
  };

  return (
    <section className={styles.section}>
      <div className="container">
        <div className="section-header">
          <p className={styles.label}>🎫 BOOKING SYSTEM</p>
          <h2 className="section-title">Book Your <span className="title-accent">Flight</span></h2>
          <div className="divider" />
        </div>

        {/* Stepper */}
        <div className={styles.stepper}>
          {STEPS.map((s, i) => (
            <div key={s} className={styles.stepWrap}>
              <div className={`${styles.stepDot} ${i < step ? styles.stepDone : ''} ${i === step ? styles.stepActive : ''}`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className={`${styles.stepLabel} ${i === step ? styles.stepLabelActive : ''}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`${styles.stepLine} ${i < step ? styles.stepLineDone : ''}`} />}
            </div>
          ))}
        </div>

        <div className={styles.card}>
          {/* Step 0: Select Flight */}
          {step === 0 && (
            <div className={styles.stepContent}>
              <h3 className={styles.stepTitle}>Choose Your Flight</h3>
              <div className={styles.flightList}>
                {flightsData.filter(f => f.status !== 'Cancelled' && f.availableSeats > 0).map(flight => (
                  <div
                    key={flight.id}
                    className={`${styles.flightRow} ${selectedFlight?.id === flight.id ? styles.flightRowSelected : ''}`}
                    onClick={() => setSelectedFlight(flight)}
                  >
                    <div className={styles.frRadio}>
                      <div className={`${styles.frRadioDot} ${selectedFlight?.id === flight.id ? styles.frRadioActive : ''}`} />
                    </div>
                    <div className={styles.frRoute}>
                      <span className={styles.frCode}>{flight.fromCode}</span>
                      <span className={styles.frArrow}>✈</span>
                      <span className={styles.frCode}>{flight.toCode}</span>
                    </div>
                    <div className={styles.frInfo}>
                      <span>{flight.from} → {flight.to}</span>
                      <span className={styles.frMeta}>{flight.departure} – {flight.arrival} · {flight.duration}</span>
                    </div>
                    <span className={`badge badge-ontime`}>{flight.class}</span>
                    <span className={styles.frPrice}>₹{flight.price.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
              <div className={styles.stepActions}>
                <button className="btn btn-primary" onClick={() => selectedFlight && setStep(1)} disabled={!selectedFlight} style={{ opacity: selectedFlight ? 1 : 0.5 }}>
                  Next: Passenger Details →
                </button>
              </div>
            </div>
          )}

          {/* Step 1: Passenger Details */}
          {step === 1 && selectedFlight && (
            <div className={styles.stepContent}>
              <h3 className={styles.stepTitle}>Passenger Information</h3>
              <div className={styles.flightSummary}>
                <span className={styles.fsRoute}>{selectedFlight.fromCode} → {selectedFlight.toCode}</span>
                <span className={styles.fsDetail}>{selectedFlight.from} → {selectedFlight.to} · {selectedFlight.departure} – {selectedFlight.arrival}</span>
                <span className={styles.fsPrice}>₹{selectedFlight.price.toLocaleString('en-IN')}</span>
              </div>
              <div className={styles.formGrid}>
                {[
                  { name: 'name', label: 'Full Name', type: 'text', placeholder: 'As on passport' },
                  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@email.com' },
                  { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 XXXXX XXXXX' },
                  { name: 'dob', label: 'Date of Birth', type: 'date', placeholder: '' },
                  { name: 'passport', label: 'Passport / ID', type: 'text', placeholder: 'Passport Number' },
                ].map(f => (
                  <div key={f.name} className={styles.formField}>
                    <label className={styles.formLabel}>{f.label}</label>
                    <input
                      className={styles.formInput}
                      type={f.type}
                      name={f.name}
                      value={passenger[f.name]}
                      onChange={handlePassengerChange}
                      placeholder={f.placeholder}
                      required
                    />
                  </div>
                ))}
              </div>
              <div className={styles.stepActions}>
                <button className="btn btn-dark" onClick={() => setStep(0)}>← Back</button>
                <button className="btn btn-primary" onClick={() => passenger.name && passenger.email && setStep(2)}
                  disabled={!passenger.name || !passenger.email} style={{ opacity: passenger.name && passenger.email ? 1 : 0.5 }}>
                  Next: Seat Selection →
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Seat Selection */}
          {step === 2 && (
            <div className={styles.stepContent}>
              <h3 className={styles.stepTitle}>Select Your Seat</h3>
              <SeatSelection onSelect={setSelectedSeat} selected={selectedSeat} />
              <div className={styles.stepActions}>
                <button className="btn btn-dark" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-primary" onClick={() => selectedSeat && setStep(3)}
                  disabled={!selectedSeat} style={{ opacity: selectedSeat ? 1 : 0.5 }}>
                  Next: Payment →
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className={styles.stepContent}>
              <h3 className={styles.stepTitle}>Payment Summary</h3>
              <div className={styles.paymentCard}>
                <div className={styles.paymentHeader}>
                  <div className={styles.paymentIcon}>💳</div>
                  <div>
                    <div className={styles.paymentTitle}>SHAKSHI AIRLINES</div>
                    <div className={styles.paymentSub}>Secure Payment Gateway</div>
                  </div>
                </div>
                <div className={styles.paymentBreakdown}>
                  <div className={styles.paymentRow}><span>Base Fare</span><span>₹{selectedFlight?.price.toLocaleString('en-IN')}</span></div>
                  <div className={styles.paymentRow}><span>Taxes & Fees</span><span>₹{Math.round(selectedFlight?.price * 0.12).toLocaleString('en-IN')}</span></div>
                  <div className={styles.paymentRow}><span>Seat ({selectedSeat})</span><span>₹500</span></div>
                  <div className={`${styles.paymentRow} ${styles.paymentTotal}`}>
                    <span>Total</span>
                    <span>₹{(selectedFlight?.price * 1.12 + 500).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  </div>
                </div>
                <div className={styles.paymentMock}>
                  <div className={styles.mockCard}>
                    <div className={styles.mockCardChip} />
                    <div className={styles.mockCardNum}>•••• •••• •••• 4242</div>
                    <div className={styles.mockCardHolder}>SHAKSHI PRIYA</div>
                  </div>
                  <div className={styles.mockInputs}>
                    <input className={styles.formInput} placeholder="Card Number" value="4242 4242 4242 4242" readOnly />
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <input className={styles.formInput} placeholder="MM/YY" value="12/27" readOnly />
                      <input className={styles.formInput} placeholder="CVV" value="•••" readOnly />
                    </div>
                  </div>
                </div>
                <p className={styles.mockNote}>⚠ This is a demo. No real payment is processed.</p>
              </div>
              <div className={styles.stepActions}>
                <button className="btn btn-dark" onClick={() => setStep(2)}>← Back</button>
                <button className="btn btn-primary" onClick={handleConfirmPayment}>
                  ✓ Confirm & Pay
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && booking && (
            <div className={styles.confirmation}>
              <div className={styles.confIcon}>🎉</div>
              <h3 className={styles.confTitle}>Booking Confirmed!</h3>
              <p className={styles.confSub}>Your flight has been successfully booked. Safe travels!</p>
              <div className={styles.ticket}>
                <div className={styles.ticketHeader}>
                  <span>✈ SHAKSHI AIRLINES</span>
                  <span>BOARDING PASS</span>
                </div>
                <div className={styles.ticketRoute}>
                  <div className={styles.ticketCity}>
                    <span className={styles.ticketCode}>{booking.flight.fromCode}</span>
                    <span>{booking.flight.from}</span>
                  </div>
                  <div className={styles.ticketMiddle}>
                    <div className={styles.ticketLine} />
                    <span>✈</span>
                    <div className={styles.ticketLine} />
                  </div>
                  <div className={styles.ticketCity}>
                    <span className={styles.ticketCode}>{booking.flight.toCode}</span>
                    <span>{booking.flight.to}</span>
                  </div>
                </div>
                <div className={styles.ticketDetails}>
                  <div className={styles.tdItem}><span>Passenger</span><strong>{booking.passenger.name}</strong></div>
                  <div className={styles.tdItem}><span>Flight</span><strong>{booking.flight.id}</strong></div>
                  <div className={styles.tdItem}><span>Date</span><strong>{booking.flight.date}</strong></div>
                  <div className={styles.tdItem}><span>Seat</span><strong>{booking.seat}</strong></div>
                  <div className={styles.tdItem}><span>Class</span><strong>{booking.flight.class}</strong></div>
                  <div className={styles.tdItem}><span>Gate</span><strong>{booking.flight.gate}</strong></div>
                </div>
                <div className={styles.ticketFooter}>
                  <div className={styles.tfItem}><span>Booking ID</span><strong>{booking.bookingId}</strong></div>
                  <div className={styles.tfItem}><span>Ticket No.</span><strong>{booking.ticketNumber}</strong></div>
                  <div className={styles.tfItem}><span>PNR</span><strong>{booking.pnr}</strong></div>
                </div>
                <div className={styles.barcode}>
                  {[...Array(40)].map((_, i) => (
                    <div key={i} className={styles.barcodeBar} style={{ height: `${Math.random() * 30 + 20}px` }} />
                  ))}
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => { setStep(0); setSelectedFlight(null); setSelectedSeat(''); setPassenger({ name: '', email: '', phone: '', dob: '', passport: '' }); setBooking(null); }}>
                Book Another Flight
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
