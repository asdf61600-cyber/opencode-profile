"use client";
import { useState } from "react";
import styles from "./TicketCard.module.css";
export default function TicketCard({
  children,
  stub,
  color = "#e9dac4",
  stubColor = "#d4b995",
  inkColor = "#30251f",
  notchSize = 14,
  interactive = true,
  className = "",
  style,
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <div
      className={`${styles.root} ${className}`}
      onPointerMove={
        interactive
          ? (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setTilt({
                x: ((e.clientY - r.top) / Math.max(1, r.height)) * -10 + 5,
                y: ((e.clientX - r.left) / Math.max(1, r.width)) * 10 - 5,
              });
            }
          : undefined
      }
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        "--paper": color,
        "--stub": stubColor,
        "--ink": inkColor,
        "--notch": `${Math.max(0, notchSize)}px`,
        "--rx": `${tilt.x}deg`,
        "--ry": `${tilt.y}deg`,
        ...style,
      }}
    >
      <div className={styles.ticket}>
        <div className={styles.main}>{children}</div>
        <div className={styles.stub}>{stub}</div>
      </div>
    </div>
  );
}