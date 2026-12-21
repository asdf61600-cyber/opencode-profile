"use client";
import styles from "./SignalBars.module.css";
export default function SignalBars({
  color = "#da967b",
  count = 9,
  size = 96,
  duration = 1.6,
  paused = false,
  label = "Loading",
  className = "",
  style,
}) {
  const bars = Math.max(3, Math.min(20, Math.round(count)));
  return (
    <div
      className={`${styles.root} ${className}`}
      role="status"
      aria-label={label}
      data-paused={paused}
      style={{
        "--color": color,
        "--size": `${Math.max(24, size)}px`,
        "--duration": `${Math.max(0.3, duration)}s`,
        ...style,
      }}
    >
      <div className={styles.bars} aria-hidden="true">
        {Array.from({ length: bars }, (_, i) => (
          <i
            key={i}
            style={{
              "--delay": `${(-i * Math.max(0.3, duration)) / bars}s`,
              "--height": `${40 + Math.sin((i / (bars - 1)) * Math.PI) * 60}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}