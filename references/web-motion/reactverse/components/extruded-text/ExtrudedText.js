"use client";
import { useState } from "react";
import styles from "./ExtrudedText.module.css";
export default function ExtrudedText({
  text = "",
  color = "#eee5d7",
  sideColor = "#756772",
  depth = 12,
  rotateX = 14,
  rotateY = -16,
  interactive = true,
  className = "",
  style,
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const layers = Math.max(1, Math.min(24, Math.round(depth)));
  return (
    <span
      className={`${styles.root} ${className}`}
      style={{
        "--extrude-x": `${rotateX + offset.y}deg`,
        "--extrude-y": `${rotateY + offset.x}deg`,
        ...style,
      }}
      onPointerMove={(event) => {
        if (!interactive) return;
        const r = event.currentTarget.getBoundingClientRect();
        setOffset({
          x: ((event.clientX - r.left) / r.width - 0.5) * 20,
          y: -((event.clientY - r.top) / r.height - 0.5) * 20,
        });
      }}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <span className={styles.accessible}>{text}</span>
      <span className={styles.object} aria-hidden="true">
        <span className={styles.measure}>{text}</span>
        {Array.from({ length: layers }, (_, i) => (
          <span
            key={i}
            className={styles.layer}
            style={{
              color: sideColor,
              transform: `translateZ(${i - layers}px)`,
            }}
          >
            {text}
          </span>
        ))}
        <span className={styles.face} style={{ color }}>
          {text}
        </span>
      </span>
    </span>
  );
}