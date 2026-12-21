"use client";
import { useRef } from "react";
import styles from "./TiltCard.module.css";
export default function TiltCard({
  children,
  maxTilt = 12,
  glare = 0.22,
  background = "#252232",
  borderRadius = 22,
  minHeight = 260,
  className = "",
  style,
}) {
  const ref = useRef(null);
  const reset = () => {
    const e = ref.current;
    if (!e) return;
    e.style.setProperty("--tilt-x", "0deg");
    e.style.setProperty("--tilt-y", "0deg");
    e.style.setProperty("--glare-opacity", "0");
  };
  return (
    <div
      ref={ref}
      className={`${styles.root} ${className}`}
      style={{ background, borderRadius, minHeight, ...style }}
      onPointerMove={(event) => {
        if (
          event.pointerType === "touch" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const e = event.currentTarget,
          r = e.getBoundingClientRect(),
          x = (event.clientX - r.left) / r.width,
          y = (event.clientY - r.top) / r.height;
        e.style.setProperty("--tilt-x", `${(0.5 - y) * maxTilt}deg`);
        e.style.setProperty("--tilt-y", `${(x - 0.5) * maxTilt}deg`);
        e.style.setProperty("--glare-x", `${x * 100}%`);
        e.style.setProperty("--glare-y", `${y * 100}%`);
        e.style.setProperty(
          "--glare-opacity",
          String(Math.max(0, Math.min(1, glare))),
        );
      }}
      onPointerLeave={reset}
    >
      <div className={styles.content}>{children}</div>
      <span className={styles.glare} aria-hidden="true" />
    </div>
  );
}