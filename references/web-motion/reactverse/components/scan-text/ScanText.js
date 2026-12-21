"use client";
import styles from "./ScanText.module.css";
export default function ScanText({
  text = "",
  color = "#f1d5ac",
  dimColor = "#857467",
  duration = 4,
  beamWidth = 28,
  paused = false,
  className = "",
  style,
}) {
  return (
    <span
      className={`${styles.root} ${className}`}
      data-paused={paused}
      style={{
        "--color": color,
        "--dim": dimColor,
        "--duration": `${Math.max(0.5, duration)}s`,
        "--beam": `${Math.max(5, Math.min(70, beamWidth))}%`,
        ...style,
      }}
    >
      <span>{text}</span>
      <span className={styles.light} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}