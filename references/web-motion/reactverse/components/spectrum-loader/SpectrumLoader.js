"use client";
import styles from "./SpectrumLoader.module.css";
export default function SpectrumLoader({
  color = "#be9fcb",
  endColor = "#dcac89",
  bars = 13,
  width = 160,
  height = 64,
  speed = 1.3,
  paused = false,
  label = "Loading",
  className = "",
  style,
}) {
  const count = Math.max(3, Math.min(40, Math.round(bars)));
  return (
    <span
      className={`${styles.root} ${className}`}
      role="status"
      aria-label={label}
      data-paused={paused}
      style={{
        width,
        maxWidth: "100%",
        height,
        "--speed": `${Math.max(0.1, speed)}s`,
        ...style,
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          className={styles.bar}
          aria-hidden="true"
          style={{
            background: `color-mix(in srgb, ${color} ${Math.round(100 - (i / (count - 1)) * 100)}%, ${endColor})`,
            "--delay": `${(-i * 0.13).toFixed(2)}s`,
            "--rest": (
              0.25 +
              0.75 * Math.sin((Math.PI * i) / (count - 1))
            ).toFixed(3),
          }}
        />
      ))}
    </span>
  );
}