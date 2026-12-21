"use client";
import { useId } from "react";
import styles from "./ArcText.module.css";
export default function ArcText({
  text = "",
  radius = 110,
  fontSize = 18,
  letterSpacing = 4,
  color = "#e5d0b6",
  speed = 30,
  reverse = false,
  paused = false,
  children,
  className = "",
  style,
}) {
  const id = useId();
  const r = Math.max(30, radius);
  const edge = r + Math.max(fontSize, 0) + 8;
  const size = edge * 2;
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        width: size,
        "--speed": `${Math.max(1, speed)}s`,
        "--direction": reverse ? "reverse" : "normal",
        "--play": paused ? "paused" : "running",
        ...style,
      }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className={styles.ring}
        aria-hidden="true"
      >
        <defs>
          <path
            id={id}
            d={`M ${edge} ${edge - r} a ${r} ${r} 0 1 1 0 ${r * 2} a ${r} ${r} 0 1 1 0 ${-r * 2}`}
          />
        </defs>
        <text fill={color} fontSize={fontSize} letterSpacing={letterSpacing}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <span className={styles.accessible}>{text}</span>
      <div className={styles.content}>{children}</div>
    </div>
  );
}