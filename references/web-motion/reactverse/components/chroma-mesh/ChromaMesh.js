"use client";
import styles from "./ChromaMesh.module.css";

export default function ChromaMesh({
  colors = ["#251648", "#e27669", "#a798ed", "#f1cfa0"],
  duration = 18,
  blur = 60,
  grain = 0.12,
  minHeight = 340,
  paused = false,
  children,
  className = "",
  style,
}) {
  const palette = Array.isArray(colors) && colors.length ? colors : ["#251648"];
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        "--mesh-a": palette[0],
        "--mesh-b": palette[1] || palette[0],
        "--mesh-c": palette[2] || palette[0],
        "--mesh-d": palette[3] || palette[1] || palette[0],
        "--mesh-duration": `${Math.max(1, duration)}s`,
        "--mesh-blur": `${Math.max(0, blur)}px`,
        "--mesh-grain": Math.max(0, Math.min(1, grain)),
        minHeight,
        ...style,
      }}
      data-paused={paused}
    >
      <div className={styles.field} aria-hidden="true">
        <i />
        <i />
      </div>
      <div className={styles.grain} aria-hidden="true" />
      {children != null && <div className={styles.content}>{children}</div>}
    </div>
  );
}