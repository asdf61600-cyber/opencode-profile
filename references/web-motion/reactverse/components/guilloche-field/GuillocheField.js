"use client";
import { useMemo } from "react";
import styles from "./GuillocheField.module.css";
export default function GuillocheField({
  color = "#c7ad7b",
  background = "#191812",
  petals = 9,
  layers = 16,
  speed = 60,
  paused = false,
  height = 420,
  children,
  className = "",
  style,
}) {
  const paths = useMemo(() => {
    const n = Math.max(3, Math.min(32, Math.round(layers))),
      p = Math.max(3, Math.min(18, Math.round(petals)));
    return Array.from(
      { length: n },
      (_, layer) =>
        Array.from({ length: 721 }, (_, i) => {
          const t = (i / 720) * Math.PI * 2,
            r = 143 + 37 * Math.cos(p * t + (layer / n) * Math.PI * 2);
          return `${i ? "L" : "M"}${(200 + r * Math.cos(t)).toFixed(2)},${(200 + r * Math.sin(t)).toFixed(2)}`;
        }).join(" ") + "Z",
    );
  }, [layers, petals]);
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        height,
        background,
        "--color": color,
        "--speed": `${Math.max(5, speed)}s`,
        ...style,
      }}
    >
      <svg
        className={styles.art}
        data-paused={paused}
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <g className={styles.lines}>
          {paths.map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="currentColor"
              strokeWidth=".45"
              opacity={0.35 + (i / paths.length) * 0.5}
            />
          ))}
          <circle
            cx="200"
            cy="200"
            r="91"
            stroke="currentColor"
            strokeWidth=".5"
          />
          <circle
            cx="200"
            cy="200"
            r="86"
            stroke="currentColor"
            strokeWidth=".3"
          />
        </g>
      </svg>
      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}