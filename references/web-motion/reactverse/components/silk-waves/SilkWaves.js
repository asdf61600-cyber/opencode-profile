"use client";
import { useId } from "react";
import styles from "./SilkWaves.module.css";
export default function SilkWaves({
  color = "#b68e86",
  highlightColor = "#f1d8ba",
  background = "#21191e",
  speed = 12,
  intensity = 0.8,
  angle = -18,
  children,
  minHeight = 380,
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
        "--silk-speed": `${Math.max(3, speed)}s`,
        "--silk-angle": `${angle}deg`,
        ...style,
      }}
    >
      <div
        className={styles.fabric}
        aria-hidden="true"
        style={{ opacity: Math.max(0, Math.min(1, intensity)) }}
      >
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor={color} stopOpacity="0" />
              <stop offset=".48" stopColor={color} stopOpacity=".25" />
              <stop offset=".58" stopColor={highlightColor} stopOpacity=".9" />
              <stop offset=".64" stopColor={color} stopOpacity=".3" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {Array.from({ length: 6 }, (_, i) => (
            <path
              className={styles.wave}
              key={i}
              fill={`url(#${id})`}
              style={{
                animationDelay: `${i * -1.7}s`,
                animationDuration: `${Math.max(3, speed) + i * 0.7}s`,
              }}
              d={`M-200 ${70 + i * 130} C180 ${-170 + i * 130} 440 ${300 + i * 85} 760 ${90 + i * 100} S1200 ${-50 + i * 120} 1500 ${180 + i * 120} L1500 ${410 + i * 120} C1150 ${140 + i * 120} 1040 ${430 + i * 100} 700 ${300 + i * 100} S160 ${60 + i * 130} -200 ${300 + i * 130}Z`}
            />
          ))}
        </svg>
      </div>
      {children != null && <div className={styles.content}>{children}</div>}
    </div>
  );
}