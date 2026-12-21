"use client";
import { useId } from "react";
import styles from "./DuneField.module.css";
export default function DuneField({
  color = "#bb8d66",
  highlightColor = "#efd3a8",
  background = "#211a18",
  speed = 18,
  minHeight = 380,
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
        ...style,
      }}
    >
      <svg
        className={styles.scene}
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2=".3" y2="1">
            <stop stopColor={highlightColor} />
            <stop offset=".25" stopColor={color} />
            <stop offset="1" stopColor={background} />
          </linearGradient>
        </defs>
        {Array.from({ length: 5 }, (_, i) => (
          <g
            key={i}
            className={styles.dune}
            style={{
              animationDelay: `${-i * 3}s`,
              opacity: Number((1 - i * 0.08).toFixed(3)),
            }}
          >
            <path
              d={`M-200 ${290 + i * 68} Q${130 + i * 55} ${80 + i * 62} ${470 + i * 45} ${300 + i * 50} T1250 ${210 + i * 70} V800 H-200Z`}
              fill={`url(#${id})`}
            />
            <path
              d={`M-200 ${290 + i * 68} Q${130 + i * 55} ${80 + i * 62} ${470 + i * 45} ${300 + i * 50} T1250 ${210 + i * 70}`}
              fill="none"
              stroke={highlightColor}
              strokeOpacity=".45"
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>
      <div className={styles.content}>{children}</div>
    </div>
  );
}