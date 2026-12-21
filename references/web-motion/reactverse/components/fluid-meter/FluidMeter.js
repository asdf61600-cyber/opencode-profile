"use client";
import { useId } from "react";
import styles from "./FluidMeter.module.css";
export default function FluidMeter({
  value = 0,
  min = 0,
  max = 100,
  label = "",
  valueLabel,
  color = "#8aacc6",
  background = "#19222d",
  size = 220,
  speed = 5,
  className = "",
  style,
}) {
  const id = useId();
  const ceiling = Math.max(min + 1, max);
  const current = Math.min(ceiling, Math.max(min, value));
  const percent = ((current - min) / (ceiling - min)) * 100;
  const level = 220 * (1 - percent / 100);
  return (
    <div
      className={`${styles.root} ${className}`}
      role="meter"
      aria-label={label || undefined}
      aria-valuemin={min}
      aria-valuemax={ceiling}
      aria-valuenow={current}
      aria-valuetext={valueLabel}
      style={{
        width: size,
        "--color": color,
        "--background": background,
        "--speed": `${Math.max(0.5, speed)}s`,
        ...style,
      }}
    >
      <svg viewBox="0 0 220 220" aria-hidden="true" className={styles.tank}>
        <defs>
          <clipPath id={id}>
            <circle cx="110" cy="110" r="102" />
          </clipPath>
          <linearGradient id={`${id}-fill`} x2="0" y2="1">
            <stop stopColor={color} />
            <stop offset="1" stopColor={color} stopOpacity=".4" />
          </linearGradient>
        </defs>
        <circle
          cx="110"
          cy="110"
          r="106"
          fill={background}
          stroke={color}
          strokeOpacity=".3"
        />
        <g clipPath={`url(#${id})`}>
          <g
            className={styles.level}
            style={{
              transform: `translateY(${Number((percent === 0 ? 235 : percent === 100 ? -15 : level).toFixed(3))}px)`,
            }}
          >
            <path
              className={styles.back}
              d="M-220 0Q-165-14-110 0T0 0T110 0T220 0T330 0T440 0V250H-220Z"
              fill={color}
              opacity=".25"
            />
            <path
              className={styles.wave}
              d="M-220 0Q-165 12-110 0T0 0T110 0T220 0T330 0T440 0V250H-220Z"
              fill={`url(#${id}-fill)`}
            />
          </g>
        </g>
        <circle
          cx="110"
          cy="110"
          r="99"
          fill="none"
          stroke="white"
          strokeOpacity=".08"
        />
      </svg>
      <div className={styles.content}>
        <strong>{valueLabel ?? `${Math.round(percent)}%`}</strong>
        {label && <span>{label}</span>}
      </div>
    </div>
  );
}