"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./loading-intro.module.css";

const INTRO_SEEN_KEY = "everytime-fitness-intro-seen";

export default function LoadingIntro() {
  const [visible, setVisible] = useState(true);
  const [opening, setOpening] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [soundHint, setSoundHint] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const openingRef = useRef(false);
  const soundEnabledRef = useRef(false);

  const playWhoosh = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    void audio.play().catch(() => {
      // Browsers may block sound until the visitor interacts with the page.
      setSoundHint(true);
    });
  }, []);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // The intro can still run when session storage is unavailable.
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setVisible(false);
      return;
    }

    const openingTimer = window.setTimeout(() => {
      openingRef.current = true;
      setOpening(true);
    }, 1150);

    const finishTimer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // Ignore storage restrictions; the intro still completes.
      }
      setVisible(false);
    }, 2550);

    return () => {
      window.clearTimeout(openingTimer);
      window.clearTimeout(finishTimer);
    };
  }, [playWhoosh]);

  const toggleSound = () => {
    const nextValue = !soundEnabledRef.current;
    soundEnabledRef.current = nextValue;
    setSoundEnabled(nextValue);
    setSoundHint(false);

    if (nextValue) {
      // The visitor gesture starts the split and the sound together.
      openingRef.current = true;
      setOpening(true);
      playWhoosh();
    }
  };

  if (!visible) return null;

  return (
    <div
      className={`${styles.intro} ${opening ? styles.opening : ""}`}
      aria-label="Everytime Fitness logo intro"
      aria-live="polite"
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
        onClick={toggleSound}
        aria-pressed={soundEnabled}
        title={soundEnabled ? "Sound enabled" : "Play the opening sound and reveal the website"}
      >
        <span className={styles.soundDot} />
        {soundEnabled ? "SOUND ON" : "ENABLE SOUND + OPEN"}
      </button>

      {soundHint && (
        <span className={styles.soundHint} role="status">
          Tap SOUND ON to play the intro effect.
        </span>
      )}

      <audio ref={audioRef} src="/intro/ef-opening-whoosh.wav" preload="auto" />
    </div>
  );
}
