import styles from './SeatSelection.module.css';

const ROWS = 10;
const COLS = ['A', 'B', 'C', '', 'D', 'E', 'F'];

// Pre-occupied seats
const OCCUPIED = new Set(['1A', '1B', '2C', '3E', '4F', '5A', '5B', '5C', '6D', '7E', '8F', '9A', '10B', '2E', '3D']);

export default function SeatSelection({ onSelect, selected }) {
  const handleSeat = (seatId) => {
    if (OCCUPIED.has(seatId)) return;
    onSelect(seatId === selected ? '' : seatId);
  };

  return (
    <div className={styles.wrap}>
      {/* Legend */}
      <div className={styles.legend}>
        <div className={styles.legendItem}><div className={`${styles.seatDemo} ${styles.available}`} />Available</div>
        <div className={styles.legendItem}><div className={`${styles.seatDemo} ${styles.occupied}`} />Occupied</div>
        <div className={styles.legendItem}><div className={`${styles.seatDemo} ${styles.selectedSeat}`} />Selected</div>
      </div>

      {/* Plane SVG nose */}
      <div className={styles.planeNose}>✈ SHAKSHI AIRLINES — Cabin View</div>

      {/* Seat Grid */}
      <div className={styles.cabin}>
        {/* Column Labels */}
        <div className={styles.colLabels}>
          {COLS.map((c, i) => (
            <div key={i} className={`${styles.colLabel} ${c === '' ? styles.aisle : ''}`}>{c}</div>
          ))}
        </div>

        {/* Rows */}
        {[...Array(ROWS)].map((_, rowIdx) => {
          const rowNum = rowIdx + 1;
          const isFirstClass = rowNum <= 2;
          const isBusiness = rowNum <= 5 && rowNum > 2;

          return (
            <div key={rowNum} className={styles.row}>
              <span className={styles.rowNum}>{rowNum}</span>
              {COLS.map((col, ci) => {
                if (col === '') return <div key={ci} className={styles.aisleSpacer} />;
                const seatId = `${rowNum}${col}`;
                const isOccupied = OCCUPIED.has(seatId);
                const isSelected = selected === seatId;
                const cls = isFirstClass ? styles.firstClass : isBusiness ? styles.business : styles.economy;

                return (
                  <button
                    key={seatId}
                    className={`${styles.seat} ${cls} ${isOccupied ? styles.occupied : ''} ${isSelected ? styles.selectedSeat : ''}`}
                    onClick={() => handleSeat(seatId)}
                    disabled={isOccupied}
                    title={`Seat ${seatId}${isOccupied ? ' (Occupied)' : ''}`}
                  >
                    <span className={styles.seatId}>{seatId}</span>
                  </button>
                );
              })}
              <span className={styles.rowNum}>{rowNum}</span>
            </div>
          );
        })}
      </div>

      {/* Class labels */}
      <div className={styles.classLabels}>
        <div className={styles.classLabel} style={{ background: 'rgba(99,102,241,0.1)', color: '#6366f1' }}>First Class (1-2)</div>
        <div className={styles.classLabel} style={{ background: 'rgba(58,134,255,0.1)', color: '#3A86FF' }}>Business (3-5)</div>
        <div className={styles.classLabel} style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>Economy (6-10)</div>
      </div>

      {selected && (
        <div className={styles.selectedInfo}>
          ✓ Seat <strong>{selected}</strong> selected
        </div>
      )}
    </div>
  );
}
