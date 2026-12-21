"use client";
import { useState } from "react";
import styles from "./MoireField.module.css";
export default function MoireField({
  color = "#c3b5d6",
  background = "#17131d",
  spacing = 12,
  speed = 30,
  interactive = true,
  minHeight = 360,
  children,
  className = "",
  style,
}) {
  const [angle, setAngle] = useState(0);
  return (
    <div
      className={`${styles.root} ${className}`}
      onPointerMove={
        interactive
          ? (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setAngle(((e.clientX - r.left) / Math.max(1, r.width)) * 18 - 9);
            }
          : undefined
      }
      onPointerLeave={() => setAngle(0)}
      style={{
        "--ink": color,
        "--spacing": `${Math.max(4, spacing)}px`,
        "--speed": `${Math.max(1, speed)}s`,
        "--angle": `${angle}deg`,
        background,
        minHeight,
        ...style,
      }}
    >
      <div className={styles.field} aria-hidden="true">
        <div className={styles.lines} />
        <div className={styles.rotator}>
          <div className={styles.lines} />
        </div>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}