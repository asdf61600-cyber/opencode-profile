"use client";
import { useId } from "react";
import styles from "./LavaLamp.module.css";
export default function LavaLamp({
  color = "#d79c79",
  liquidColor = "#37273d",
  background = "#1d1921",
  speed = 12,
  paused = false,
  height = 420,
  className = "",
  style,
}) {
  const id = useId().replace(/:/g, "");
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        height,
        background,
        "--color": color,
        "--liquid": liquidColor,
        "--speed": `${Math.max(3, speed)}s`,
        ...style,
      }}
    >
      <svg
        className={styles.art}
        viewBox="0 0 360 420"
        aria-hidden="true"
        data-paused={paused}
      >
        <defs>
          <clipPath id={`glass-${id}`}>
            <path d="M146 66h68l43 235q-77 22-154 0Z" />
          </clipPath>
          <filter id={`merge-${id}`}>
            <feGaussianBlur stdDeviation="7" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"
            />
          </filter>
          <linearGradient id={`metal-${id}`}>
            <stop stopColor="#303039" />
            <stop offset=".3" stopColor="#9c9292" />
            <stop offset=".55" stopColor="#5e5963" />
            <stop offset="1" stopColor="#27242d" />
          </linearGradient>
        </defs>
        <ellipse cx="180" cy="388" rx="86" ry="9" fill="#000" opacity=".25" />
        <g clipPath={`url(#glass-${id})`}>
          <path d="M90 60h180v270H90Z" fill="var(--liquid)" />
          <g filter={`url(#merge-${id})`} fill="var(--color)">
            <ellipse cx="180" cy="314" rx="80" ry="25" />
            <ellipse cx="180" cy="60" rx="42" ry="13" />
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse
                key={i}
                className={styles.blob}
                cx={155 + (i % 3) * 25}
                cy={255 - i * 18}
                rx={18 + i * 3}
                ry={22 + i * 4}
                style={{
                  "--delay": `${-i * 3.7}s`,
                  "--drift": `${i % 2 ? 18 : -18}px`,
                }}
              />
            ))}
          </g>
          <path
            d="m144 88-31 193"
            stroke="#fff"
            strokeOpacity=".15"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="m209 85 35 200"
            stroke="#fff"
            strokeOpacity=".08"
            strokeWidth="9"
          />
        </g>
        <path d="m146 66 8-32h52l8 32Z" fill={`url(#metal-${id})`} />
        <path
          d="M103 301q77 22 154 0l-31 37 13 38H121l13-38Z"
          fill={`url(#metal-${id})`}
        />
        <path d="M125 367h110" stroke="#ffffff15" />
      </svg>
    </div>
  );
}