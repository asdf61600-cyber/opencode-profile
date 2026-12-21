"use client";
import styles from "./ConstellationField.module.css";
export default function ConstellationField({
  color = "#aec3dc",
  background = "#111923",
  count = 45,
  speed = 45,
  paused = false,
  minHeight = 360,
  children,
  className = "",
  style,
}) {
  const total = Math.max(8, Math.min(90, Math.round(count)));
  const points = Array.from({ length: total }, (_, i) => ({
    x: +(30 + ((i * 173.31 + 19) % 580)).toFixed(3),
    y: +(25 + ((i * i * 47.73 + 71) % 350)).toFixed(3),
  }));
  const edges = [];
  points.forEach((p, i) =>
    points.slice(i + 1).forEach((q, j) => {
      if (Math.hypot(p.x - q.x, p.y - q.y) < 95) edges.push([i, i + j + 1]);
    }),
  );
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        background,
        minHeight,
        color,
        "--speed": `${Math.max(1, speed)}s`,
        ...style,
      }}
      data-paused={paused}
    >
      <svg
        className={styles.sky}
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g className={styles.cluster}>
          {edges.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={points[a].x}
              y1={points[a].y}
              x2={points[b].x}
              y2={points[b].y}
              stroke="currentColor"
              strokeOpacity=".17"
              strokeWidth=".6"
            />
          ))}
          {points.map((p, i) => (
            <g
              key={i}
              className={styles.star}
              style={{ animationDelay: `-${i % 7}s` }}
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={i % 5 === 0 ? 2 : 1.1}
                fill="currentColor"
              />
              {i % 5 === 0 && (
                <>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity=".25"
                    strokeWidth=".6"
                  />
                  <path
                    d={`M${p.x - 8} ${p.y}h16M${p.x} ${p.y - 8}v16`}
                    stroke="currentColor"
                    strokeOpacity=".3"
                    strokeWidth=".5"
                  />
                </>
              )}
            </g>
          ))}
        </g>
      </svg>
      <div className={styles.content}>{children}</div>
    </div>
  );
}