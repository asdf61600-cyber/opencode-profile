"use client";
import { useId, useState } from "react";
import styles from "./ContourField.module.css";
export default function ContourField({
  color = "#bbabce",
  background = "#19161e",
  lines = 22,
  spacing = 12,
  speed = 24,
  lineWidth = 0.8,
  interactive = true,
  children,
  minHeight = 380,
  className = "",
  style,
}) {
  const id = useId().replaceAll(":", "");
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const paths = Array.from(
    { length: Math.max(3, Math.min(45, Math.round(lines))) },
    (_, index) => {
      const radius = 34 + index * Math.max(3, spacing);
      return (
        Array.from({ length: 101 }, (_, i) => {
          const angle = (i / 100) * Math.PI * 2;
          const wave =
            1 +
            0.11 * Math.sin(angle * 3 + index * 0.1) +
            0.07 * Math.cos(angle * 5 - index * 0.08);
          return `${i ? "L" : "M"}${(500 + Math.cos(angle) * radius * 1.5 * wave).toFixed(1)},${(350 + Math.sin(angle) * radius * wave).toFixed(1)}`;
        }).join(" ") + "Z"
      );
    },
  );
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        background,
        minHeight,
        "--contour-speed": `${Math.max(4, speed)}s`,
        ...style,
      }}
      onPointerMove={(event) => {
        if (!interactive) return;
        const rect = event.currentTarget.getBoundingClientRect();
        setPoint({
          x: (event.clientX - rect.left) / rect.width - 0.5,
          y: (event.clientY - rect.top) / rect.height - 0.5,
        });
      }}
      onPointerLeave={() => setPoint({ x: 0, y: 0 })}
    >
      <div
        className={styles.field}
        style={{ transform: `translate(${point.x * 24}px,${point.y * 24}px)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id={id}>
              <stop stopColor={color} stopOpacity=".12" />
              <stop offset=".65" stopColor={color} stopOpacity=".85" />
              <stop offset="1" stopColor={color} stopOpacity=".08" />
            </radialGradient>
          </defs>
          <g
            className={styles.contours}
            fill="none"
            stroke={`url(#${id})`}
            strokeWidth={Math.max(0.2, lineWidth)}
          >
            {paths.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </svg>
      </div>
      {children != null && <div className={styles.content}>{children}</div>}
    </div>
  );
}