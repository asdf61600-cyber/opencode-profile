"use client";
import { useMemo } from "react";
import styles from "./WaveLattice.module.css";
export default function WaveLattice({
  color = "#a7bfd2",
  background = "#141d26",
  density = 22,
  amplitude = 35,
  speed = 12,
  paused = false,
  height = 420,
  children,
  className = "",
  style,
}) {
  const paths = useMemo(() => {
    const n = Math.max(6, Math.min(40, Math.round(density))),
      a = Math.max(0, Math.min(80, amplitude));
    const point = (x, z) => [
      300 + (x - 0.5) * (230 + z * 420),
      70 +
        z * 300 -
        Math.sin(x * Math.PI * 3 + z * 5) * a * Math.sin(z * Math.PI),
    ];
    const line = (points) =>
      points
        .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`)
        .join(" ");
    return [
      ...Array.from({ length: n }, (_, i) =>
        line(Array.from({ length: 81 }, (_, j) => point(j / 80, i / (n - 1)))),
      ),
      ...Array.from({ length: n }, (_, i) =>
        line(Array.from({ length: 81 }, (_, j) => point(i / (n - 1), j / 80))),
      ),
    ];
  }, [density, amplitude]);
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        height,
        background,
        "--color": color,
        "--speed": `${Math.max(1, speed)}s`,
        ...style,
      }}
    >
      <svg
        className={styles.art}
        viewBox="0 0 600 420"
        aria-hidden="true"
        data-paused={paused}
      >
        <g>
          {paths.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="currentColor"
              strokeWidth=".65"
              opacity={0.2 + (i % 5) * 0.1}
            />
          ))}
        </g>
      </svg>
      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}