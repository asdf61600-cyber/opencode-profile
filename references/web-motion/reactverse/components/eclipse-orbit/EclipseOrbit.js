"use client";
import styles from "./EclipseOrbit.module.css";
export default function EclipseOrbit({
  color = "#f4c698",
  background = "#100f14",
  size = 210,
  speed = 20,
  tilt = -28,
  minHeight = 380,
  children,
  className = "",
  style,
}) {
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        "--color": color,
        "--size": `${size}px`,
        "--speed": `${Math.max(1, speed)}s`,
        "--tilt": `${tilt}deg`,
        background,
        minHeight,
        ...style,
      }}
    >
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.halo} />
        <div className={styles.ring} />
        <div className={styles.sphere} />
        <div className={styles.frontRing} />
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}