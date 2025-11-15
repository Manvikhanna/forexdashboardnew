"use client";

import styles from "./style.module.css";

export default function ForexTable({ data }) {
  return (
    <div className={styles.tableWrapper}>
      {data.map((item) => (
        <div key={item.id} className={styles.forexCard}>
          <div className={styles.cardContent}>
            <div className={styles.leftSection}>
              <div className={styles.iconBox}>
                <div className={styles.flagCircle}>
                  <img src="/flags/us.png" alt="US Flag" className={styles.flagLeftImg} />
                  <img src="/flags/be.png" alt="Belgium Flag" className={styles.flagRightImg} />
                </div>
              </div>

              <div className={styles.pairInfo}>
                <div className={styles.timeLabel}>{item.time}</div>
                <div className={styles.pairName}>{item.pair}</div>
                <div className={styles.changeLabel}>+30 (+23.2%)</div>
              </div>
            </div>

            <div className={styles.rightSection}>
              <div className={styles.priceGroup}>
                <div className={`${styles.price} ${styles[item.bidColor]}`}>{item.bid}</div>
                <div className={styles.label}>{item.bidLabel}</div>
              </div>

              <div className={styles.priceGroup}>
                <div className={`${styles.price} ${styles[item.askColor]}`}>{item.ask}</div>
                <div className={styles.label}>{item.askLabel}</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
