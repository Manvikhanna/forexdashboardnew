"use client";

import styles from "./style.module.css";

const tabs = ["Favourites", "Forex", "Crypto", "Indices", "Derivatives"];

export default function TabNavigation({ activeTab, setActiveTab }) {
  return (
    <nav className={styles.tabNav}>
      <div className={styles.tabsContainer}>
        {tabs.map((tab) => (
          <button key={tab} className={`${styles.tab} ${activeTab === tab ? styles.active : ""}`} onClick={() => setActiveTab(tab)}>
            {tab}
          </button>
        ))}
      </div>
    </nav>
  );
}
