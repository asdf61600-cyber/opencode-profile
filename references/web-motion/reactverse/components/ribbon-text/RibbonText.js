"use client";
import styles from "./RibbonText.module.css";
export default function RibbonText({
  text = "",
  color = "#ead8c5",
  amplitude = 12,
  speed = 3,
  stagger = 90,
  paused = false,
  className = "",
  style,
}) {
  return (
    <span
      className={`${styles.root} ${className}`}
      style={{
        color,
        "--amplitude": `${amplitude}px`,
        "--speed": `${Math.max(0.1, speed)}s`,
        "--play": paused ? "paused" : "running",
        ...style,
      }}
    >
      <span className={styles.accessible}>{text}</span>
      <span aria-hidden="true" className={styles.letters}>
        {Array.from(text).map((letter, index) => (
          <span key={index} style={{ animationDelay: `${-index * stagger}ms` }}>
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
      </span>
    </span>
  );
}