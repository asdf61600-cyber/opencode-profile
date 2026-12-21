"use client";
import styles from "./HalftoneWave.module.css";
export default function HalftoneWave({
  color = "#b4bfdc",
  background = "#12151f",
  columns = 26,
  rows = 15,
  speed = 4,
  dotSize = 3,
  minHeight = 360,
  children,
  className = "",
  style,
}) {
  const cols = Math.max(4, Math.min(50, Math.round(columns)));
  const count = Math.max(4, Math.min(30, Math.round(rows)));
  const seconds = Math.max(0.5, speed);
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{ background, minHeight, "--speed": `${seconds}s`, ...style }}
    >
      <svg
        className={styles.field}
        viewBox="0 0 600 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {Array.from({ length: cols * count }, (_, i) => {
          const x = i % cols,
            y = Math.floor(i / cols);
          return (
            <circle
              key={i}
              cx={Number((20 + (x * 560) / (cols - 1)).toFixed(3))}
              cy={Number((20 + (y * 320) / (count - 1)).toFixed(3))}
              r={Math.max(0.5, dotSize)}
              fill={color}
              style={{
                animationDelay: `${Number((-(x * 0.14 + y * 0.08) * seconds).toFixed(3))}s`,
              }}
            />
          );
        })}
      </svg>
      <div className={styles.content}>{children}</div>
    </div>
  );
}