import { useState } from 'react';
import BookingPopup from '../BookingPopup/BookingPopup';
import styles from './FlightSearch.module.css';

const cities = [
  'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad',
  'Dubai', 'London', 'Paris', 'Singapore', 'Tokyo', 'New York',
  'Bangkok', 'Sydney', 'Frankfurt', 'Doha', 'Kuala Lumpur',
];
const classes = ['Economy', 'Premium Economy', 'Business', 'First Class'];

export default function FlightSearch() {
  const [form, setForm] = useState({
    from: '',
    to: '',
    departure: '',
    returnDate: '',
    passengers: 1,
    classType: 'Economy',
    tripType: 'roundtrip',
  });
  const [showPopup, setShowPopup] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(err => ({ ...err, [e.target.name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.from) e.from = 'Required';
    if (!form.to) e.to = 'Required';
    if (!form.departure) e.departure = 'Required';
    if (form.from && form.to && form.from === form.to) e.to = 'Must differ from origin';
    return e;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setShowPopup(true);
  };

  return (
    <section id="search" className={styles.section}>
      <div className={styles.wrapper}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerIcon}>✈</div>
          <div>
            <h2 className={styles.title}>Find Your Flight</h2>
            <p className={styles.subtitle}>Search from 15+ routes and classes</p>
          </div>
        </div>

        {/* Trip Type Toggle */}
        <div className={styles.tripToggle}>
          {['roundtrip', 'oneway', 'multicity'].map(type => (
            <button
              key={type}
              className={`${styles.tripBtn} ${form.tripType === type ? styles.tripBtnActive : ''}`}
              onClick={() => setForm(f => ({ ...f, tripType: type }))}
              type="button"
            >
              {type === 'roundtrip' ? '⇄ Round Trip' : type === 'oneway' ? '→ One Way' : '⇉ Multi-City'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearch} className={styles.form}>
          <div className={styles.row}>
            {/* From */}
            <div className={styles.field}>
              <label className={styles.label}>
                <span className={styles.labelIcon}>🛫</span> From
              </label>
              <select name="from" value={form.from} onChange={handleChange} className={`${styles.input} ${errors.from ? styles.inputError : ''}`}>
                <option value="">Select Origin</option>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.from && <span className={styles.error}>{errors.from}</span>}
            </div>

            {/* Swap Button */}
            <button type="button" className={styles.swapBtn}
              onClick={() => setForm(f => ({ ...f, from: f.to, to: f.from }))}>
              ⇄
            </button>

            {/* To */}
            <div className={styles.field}>
              <label className={styles.label}>
                <span className={styles.labelIcon}>🛬</span> To
              </label>
              <select name="to" value={form.to} onChange={handleChange} className={`${styles.input} ${errors.to ? styles.inputError : ''}`}>
                <option value="">Select Destination</option>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.to && <span className={styles.error}>{errors.to}</span>}
            </div>

            {/* Departure */}
            <div className={styles.field}>
              <label className={styles.label}>
                <span className={styles.labelIcon}>📅</span> Departure
              </label>
              <input type="date" name="departure" value={form.departure} onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className={`${styles.input} ${errors.departure ? styles.inputError : ''}`} />
              {errors.departure && <span className={styles.error}>{errors.departure}</span>}
            </div>

            {/* Return */}
            {form.tripType === 'roundtrip' && (
              <div className={styles.field}>
                <label className={styles.label}>
                  <span className={styles.labelIcon}>📅</span> Return
                </label>
                <input type="date" name="returnDate" value={form.returnDate} onChange={handleChange}
                  min={form.departure || new Date().toISOString().split('T')[0]}
                  className={styles.input} />
              </div>
            )}
          </div>

          <div className={styles.row}>
            {/* Passengers */}
            <div className={styles.field}>
              <label className={styles.label}>
                <span className={styles.labelIcon}>👤</span> Passengers
              </label>
              <div className={styles.counter}>
                <button type="button" className={styles.counterBtn}
                  onClick={() => setForm(f => ({ ...f, passengers: Math.max(1, f.passengers - 1) }))}>−</button>
                <span className={styles.counterNum}>{form.passengers}</span>
                <button type="button" className={styles.counterBtn}
                  onClick={() => setForm(f => ({ ...f, passengers: Math.min(9, f.passengers + 1) }))}>+</button>
              </div>
            </div>

            {/* Class */}
            <div className={styles.field} style={{ flex: 2 }}>
              <label className={styles.label}>
                <span className={styles.labelIcon}>💺</span> Class
              </label>
              <div className={styles.classGrid}>
                {classes.map(cls => (
                  <button
                    key={cls} type="button"
                    className={`${styles.classBtn} ${form.classType === cls ? styles.classBtnActive : ''}`}
                    onClick={() => setForm(f => ({ ...f, classType: cls }))}
                  >{cls}</button>
                ))}
              </div>
            </div>

            {/* Search Button */}
            <button type="submit" className={`btn btn-primary ${styles.searchBtn}`}>
              🔍 Search Flights
            </button>
          </div>
        </form>
      </div>

      {showPopup && (
        <BookingPopup
          searchData={form}
          onClose={() => setShowPopup(false)}
        />
      )}
    </section>
  );
}
