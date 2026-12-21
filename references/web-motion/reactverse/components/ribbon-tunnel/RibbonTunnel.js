"use client";
import styles from "./RibbonTunnel.module.css";
export default function RibbonTunnel({
  color = "#b8a0e8",
  background = "#100e18",
  count = 18,
  speed = 16,
  twist = 8,
  paused = false,
  height = 420,
  children,
  className = "",
  style,
}) {
  const rings = Math.max(3, Math.min(40, Math.round(count)));
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        height,
        background,
        "--color": color,
        "--speed": `${Math.max(1, speed)}s`,
        ...style,
      }}
    >
      <div className={styles.scene} aria-hidden="true" data-paused={paused}>
        {Array.from({ length: rings }, (_, i) => (
          <i
            key={i}
            className={styles.ring}
            style={{
              "--size": `${100 - (i * 88) / rings}%`,
              "--turn": `${i * twist}deg`,
              "--delay": `${(-i * Math.max(1, speed)) / rings}s`,
              opacity: 1 - (i / rings) * 0.65,
            }}
          />
        ))}
      </div>
      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}