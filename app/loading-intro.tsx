"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./loading-intro.module.css";

export default function LoadingIntro() {
  const [visible, setVisible] = useState(true);
  const [opening, setOpening] = useState(false);
  const [soundHint, setSoundHint] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const startedRef = useRef(false);

  const startIntro = useCallback((withSound: boolean) => {
    if (startedRef.current) return;
    startedRef.current = true;
    setOpening(true);

    if (withSound && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.72;
      void audioRef.current.play().catch(() => setSoundHint(true));
    }

    window.setTimeout(() => setVisible(false), 1450);
  }, []);

  useEffect(() => {
    // Always show the intro on a fresh page load; do not suppress it with sessionStorage
    // or the operating system's reduced-motion setting.
    const timer = window.setTimeout(() => startIntro(false), 2600);
    return () => window.clearTimeout(timer);
  }, [startIntro]);

  if (!visible) return null;

  return (
    <div
      className={`${styles.intro} ${opening ? styles.opening : ""}`}
      role="dialog"
      aria-label="EVERYTIME FITNESS opening animation"
      aria-modal="true"
    >
      <div className={styles.tint} />

      <div className={`${styles.panel} ${styles.leftPanel}`}>
        <img
          className={`${styles.logoHalf} ${styles.leftLogo}`}
          src="/intro/ef-left.png"
          alt=""
          draggable={false}
        />
      </div>

      <div className={`${styles.panel} ${styles.rightPanel}`}>
        <img
          className={`${styles.logoHalf} ${styles.rightLogo}`}
          src="/intro/ef-right.png"
          alt=""
          draggable={false}
        />
      </div>

      <div className={styles.centerFlash} />

      <div className={styles.brandLine}>
        <span>STRONGER</span>
        <i />
        <span>FITTER</span>
        <i />
        <span>EVERYTIME</span>
      </div>

      <button
        type="button"
        className={styles.soundButton}
        onClick={() => startIntro(true)}
      >
        <span className={styles.soundDot} />
        ENABLE SOUND + OPEN
      </button>

      {soundHint && (
        <span className={styles.soundHint} role="status">
          Sound was blocked by your browser. The animation will still open.
        </span>
      )}

      <audio
        ref={audioRef}
        src="/intro/ef-opening-whoosh.wav"
        preload="auto"
      />
    </div>
  );
}
