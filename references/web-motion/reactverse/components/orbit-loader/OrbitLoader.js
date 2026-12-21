"use client";
import styles from "./OrbitLoader.module.css";
export default function OrbitLoader({
  size = 90,
  color = "#d7c0e7",
  speed = 2,
  label = "Loading",
  loading = true,
  children,
  className = "",
  style,
}) {
  if (!loading)
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  return (
    <div
      className={`${styles.root} ${className}`}
      role="status"
      style={{
        "--size": `${Math.max(20, size)}px`,
        "--color": color,
        "--speed": `${Math.max(0.2, speed)}s`,
        ...style,
      }}
    >
      <div className={styles.orbit} aria-hidden="true">
        <span />
        <span />
        <span />
        <i />
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
}