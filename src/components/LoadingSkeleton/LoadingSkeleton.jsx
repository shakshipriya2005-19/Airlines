import styles from './LoadingSkeleton.module.css';

export default function LoadingSkeleton({ type = 'card', count = 1 }) {
  const renderSkeleton = () => {
    switch (type) {
      case 'dashboard':
        return (
          <div className={styles.dashboardGrid}>
            <div className={styles.statCardSkeleton}>
              <div className={`${styles.shimmer} ${styles.circle}`} />
              <div className={styles.textGroup}>
                <div className={`${styles.shimmer} ${styles.titleLine}`} />
                <div className={`${styles.shimmer} ${styles.valueLine}`} />
              </div>
            </div>
            <div className={styles.statCardSkeleton}>
              <div className={`${styles.shimmer} ${styles.circle}`} />
              <div className={styles.textGroup}>
                <div className={`${styles.shimmer} ${styles.titleLine}`} />
                <div className={`${styles.shimmer} ${styles.valueLine}`} />
              </div>
            </div>
            <div className={styles.statCardSkeleton}>
              <div className={`${styles.shimmer} ${styles.circle}`} />
              <div className={styles.textGroup}>
                <div className={`${styles.shimmer} ${styles.titleLine}`} />
                <div className={`${styles.shimmer} ${styles.valueLine}`} />
              </div>
            </div>
            <div className={`${styles.shimmer} ${styles.chartSkeleton}`} />
          </div>
        );
      case 'board':
        return (
          <div className={styles.boardSkeleton}>
            <div className={styles.boardHeaderSkeleton}>
              <div className={`${styles.shimmer} ${styles.titleLine}`} style={{ width: '250px' }} />
              <div className={styles.searchBarSkeleton}>
                <div className={styles.shimmer} />
              </div>
            </div>
            <div className={styles.rowsContainer}>
              {[...Array(count)].map((_, idx) => (
                <div key={idx} className={styles.rowSkeleton}>
                  <div className={`${styles.shimmer} ${styles.idBlock}`} />
                  <div className={`${styles.shimmer} ${styles.routeBlock}`} />
                  <div className={`${styles.shimmer} ${styles.timeBlock}`} />
                  <div className={`${styles.shimmer} ${styles.gateBlock}`} />
                  <div className={`${styles.shimmer} ${styles.statusBlock}`} />
                </div>
              ))}
            </div>
          </div>
        );
      case 'card':
      default:
        return (
          <div className={styles.cardGrid}>
            {[...Array(count)].map((_, idx) => (
              <div key={idx} className={styles.cardSkeleton}>
                <div className={`${styles.shimmer} ${styles.cardHeader}`} />
                <div className={styles.cardBody}>
                  <div className={`${styles.shimmer} ${styles.titleLine}`} />
                  <div className={`${styles.shimmer} ${styles.textLine}`} />
                  <div className={`${styles.shimmer} ${styles.textLineShort}`} />
                </div>
              </div>
            ))}
          </div>
        );
    }
  };

  return <div className={styles.container}>{renderSkeleton()}</div>;
}
