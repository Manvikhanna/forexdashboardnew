"use client";

import { useState } from "react";
import Header from "@/components/Header/Header";
import TabNavigation from "@/components/TabNavigation/TabNavigation";
import ForexTable from "@/components/ForexTable/ForexTable";
import BottomNav from "@/components/BottomNav/BottomNav";
import styles from "./style.module.css";

const forexData = [
  { id: 1, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "red", askColor: "green" },
  { id: 2, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "green", askColor: "green" },
  { id: 3, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "red", askColor: "red" },
  { id: 4, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "red", askColor: "green" },
  { id: 5, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "red", askColor: "green" },
  { id: 6, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "green", askColor: "green" },
  { id: 7, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "green", askColor: "red" },
  { id: 8, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "red", askColor: "red" },
  { id: 9, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "red", askColor: "green" },
  { id: 10, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "red", askColor: "green" },
  { id: 11, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "red", askColor: "green" },
  { id: 12, time: "15:00:00", pair: "EUR/GBP", bid: "1478.256369", ask: "1478.256369", bidLabel: "L:235698", askLabel: "H:25.3659", bidColor: "red", askColor: "green" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("Forex");

  return (
    <main className={styles.container}>
      <Header />
      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className={styles.tableContainer}>
        <ForexTable data={forexData} />
      </div>
      <BottomNav />
    </main>
  );
}
