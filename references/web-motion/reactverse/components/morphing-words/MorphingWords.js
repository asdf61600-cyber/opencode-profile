"use client";
import { useEffect, useState } from "react";
import styles from "./MorphingWords.module.css";
export default function MorphingWords({
  words = [],
  interval = 3000,
  color = "#e5d4c3",
  paused = false,
  className = "",
  style,
}) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused || words.length < 2) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    const sync = () => {
      clearInterval(timer);
      if (!media.matches && !document.hidden)
        timer = setInterval(
          () => setIndex((i) => i + 1),
          Math.max(1000, interval),
        );
    };
    sync();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [interval, paused, words.length]);
  const current = words.length ? index % words.length : 0;
  return (
    <span className={`${styles.root} ${className}`} style={{ color, ...style }}>
      <span className={styles.measure} aria-hidden="true">
        {words.map((word, i) => (
          <span key={i}>{word}</span>
        ))}
      </span>
      {index > 0 && words.length > 1 && (
        <span
          key={`out-${index}`}
          className={styles.outgoing}
          aria-hidden="true"
        >
          {words[(current - 1 + words.length) % words.length]}
        </span>
      )}
      {words.length > 0 && (
        <span key={`${current}-${words[current]}`} className={styles.word}>
          {words[current]}
        </span>
      )}
    </span>
  );
}