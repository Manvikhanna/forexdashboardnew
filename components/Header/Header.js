import { Menu, Filter } from "lucide-react";
import styles from "./style.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <button className={styles.menuBtn} aria-label="Menu">
          <Menu size={24} />
        </button>
      </div>

      <div className={styles.rightSection}>
        <button className={styles.filterBtn} aria-label="Filter">
          <Filter size={24} />
        </button>
      </div>
    </header>
  );
}
