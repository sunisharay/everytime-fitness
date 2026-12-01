
"use client";

import { useEffect, useState } from "react";
import styles from "./loading-intro.module.css";

export default function LoadingIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2500);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.stage} aria-hidden="true">
      <img
        src="/intro/ef-left.png"
        alt=""
        className={`${styles.logoPiece} ${styles.leftPiece}`}
      />

      <img
        src="/intro/ef-right.png"
        alt=""
        className={`${styles.logoPiece} ${styles.rightPiece}`}
      />

      <div className={styles.centerFlash} />
      <div className={styles.greenFlash} />
    </div>
  );
}
