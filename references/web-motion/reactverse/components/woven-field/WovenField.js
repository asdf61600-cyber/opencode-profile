"use client";
import { useId } from "react";
import styles from "./WovenField.module.css";
export default function WovenField({
  color = "#a39078",
  background = "#181612",
  scale = 1,
  angle = -30,
  speed = 40,
  paused = false,
  minHeight = 360,
  children,
  className = "",
  style,
}) {
  const id = useId().replaceAll(":", "");
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        background,
        minHeight,
        "--speed": `${Math.max(1, speed)}s`,
        "--angle": `${angle}deg`,
        ...style,
      }}
    >
      <svg
        className={styles.field}
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        data-paused={paused}
      >
        <defs>
          <linearGradient id={`${id}-warp`}>
            <stop stopColor="#000" stopOpacity=".65" />
            <stop offset=".28" stopColor={color} />
            <stop offset=".56" stopColor={color} />
            <stop offset="1" stopColor="#000" stopOpacity=".6" />
          </linearGradient>
          <linearGradient id={`${id}-weft`} x2="0" y2="1">
            <stop stopColor="#000" stopOpacity=".65" />
            <stop offset=".28" stopColor={color} />
            <stop offset=".56" stopColor={color} />
            <stop offset="1" stopColor="#000" stopOpacity=".6" />
          </linearGradient>
          <pattern
            id={`${id}-cloth`}
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
            patternTransform={`scale(${Math.max(0.3, scale)})`}
          >
            <path
              d="M15 0h30v120H15zM75 0h30v120H75z"
              fill={`url(#${id}-warp)`}
            />
            <path
              d="M0 15h120v30H0zM0 75h120v30H0z"
              fill={`url(#${id}-weft)`}
            />
            <path
              d="M15 0h30v60H15zM75 60h30v60H75z"
              fill={`url(#${id}-warp)`}
            />
            <path
              d="M22 0v60m60 0v60M0 82h60m0-60h60"
              stroke="#fff"
              strokeOpacity=".12"
            />
          </pattern>
        </defs>
        <g className={styles.fabric}>
          <rect
            x="-800"
            y="-800"
            width="2400"
            height="2100"
            fill={`url(#${id}-cloth)`}
          />
        </g>
      </svg>
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.content}>{children}</div>
    </div>
  );
}