"use client";
import { useRef } from "react";
import styles from "./SpotlightCard.module.css";
export default function SpotlightCard({
  children,
  spotlightColor = "#b5f5d1",
  radius = 320,
  intensity = 0.16,
  className = "",
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}) {
  const ref = useRef(null);
  return (
    <div
      {...props}
      ref={ref}
      className={`${styles.card} ${className}`}
      style={{
        "--spotlight-color": spotlightColor,
        "--spotlight-radius": `${Math.max(0, radius)}px`,
        "--spotlight-opacity": Math.min(1, Math.max(0, intensity)),
        ...style,
      }}
      onPointerMove={(event) => {
        const bounds = ref.current.getBoundingClientRect();
        ref.current.style.setProperty(
          "--spotlight-x",
          `${event.clientX - bounds.left}px`,
        );
        ref.current.style.setProperty(
          "--spotlight-y",
          `${event.clientY - bounds.top}px`,
        );
        onPointerMove?.(event);
      }}
      onPointerLeave={onPointerLeave}
    >
      <div className={styles.content}>{children}</div>
    </div>
  );
}