"use client";
import styles from "./KineticMobile.module.css";
export default function KineticMobile({
  color = "#d8ad83",
  secondaryColor = "#919ebc",
  lineColor = "#a69b8e",
  background = "#211e20",
  speed = 8,
  paused = false,
  height = 420,
  className = "",
  style,
}) {
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        height,
        background,
        "--color": color,
        "--secondary": secondaryColor,
        "--line": lineColor,
        "--speed": `${Math.max(2, speed)}s`,
        ...style,
      }}
    >
      <svg
        viewBox="0 0 420 420"
        className={styles.art}
        aria-hidden="true"
        data-paused={paused}
      >
        <path d="M210 0v74" className={styles.line} />
        <g className={styles.upper}>
          <path
            d="M110 96q100-44 200 0M110 96v77M310 96v85"
            className={styles.line}
          />
          <g className={styles.disc}>
            <circle cx="110" cy="206" r="33" fill="var(--color)" />
            <path d="M78 206a33 33 0 0 0 64 0" fill="#0001" />
          </g>
          <g className={styles.lower}>
            <path
              d="M245 205q65-48 130 0M245 205v75M375 205v39"
              className={styles.line}
            />
            <path d="M210 284h70a35 35 0 0 1-70 0" fill="var(--secondary)" />
            <circle
              cx="375"
              cy="261"
              r="17"
              fill="none"
              stroke="var(--color)"
              strokeWidth="7"
            />
          </g>
        </g>
        <ellipse cx="210" cy="385" rx="105" ry="9" fill="#000" opacity=".2" />
      </svg>
    </div>
  );
}