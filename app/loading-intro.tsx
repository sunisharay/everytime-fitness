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

    // Keep the split panels visible until their outward animation finishes.
    window.setTimeout(() => setVisible(false), 1650);
  }, []);

  useEffect(() => {
    // Keep the intro on screen long enough to be noticed. Visitors can also
    // start it immediately with sound using the button.
    const timer = window.setTimeout(() => startIntro(false), 6000);
    return () => window.clearTimeout(timer);
  }, [startIntro]);

  if (!visible) return null;

  return (
    <div
      className={`${styles.intro} ${opening ? styles.opening : ""}`}
      role="dialog"
      aria-label="Everytime Fitness opening animation"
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
          Browser blocked audio. The visual intro will still open automatically.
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
