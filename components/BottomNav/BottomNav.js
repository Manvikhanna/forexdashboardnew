"use client";

import { Home, TrendingUp, Clock, User } from "lucide-react";
import styles from "./style.module.css";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "trade", label: "Trade", icon: TrendingUp },
  { id: "history", label: "History", icon: Clock },
  { id: "profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  return (
    <nav className={styles.bottomNav}>
      <div className={styles.navContainer}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} className={`${styles.navItem} ${item.id === "home" ? styles.active : ""}`} aria-label={item.label}>
              <Icon size={24} />
              <span className={styles.label}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
