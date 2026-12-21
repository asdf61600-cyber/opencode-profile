"use client";
import styles from "./ParticleVortex.module.css";
export default function ParticleVortex({
  color = "#ccb6e3",
  background = "#15111d",
  count = 180,
  speed = 40,
  minHeight = 400,
  children,
  className = "",
  style,
}) {
  const total = Math.max(20, Math.min(500, Math.round(count)));
  const dots = Array.from({ length: total }, (_, i) => {
    const t = i / Math.max(1, total - 1);
    const angle = t * Math.PI * 18;
    const r = 25 + t * 210;
    return {
      x: Number((250 + Math.cos(angle) * r).toFixed(3)),
      y: Number((250 + Math.sin(angle) * r * 0.62).toFixed(3)),
      r: Number((0.8 + (((i * 7) % 11) / 11) * 1.3).toFixed(3)),
      opacity: Number((0.2 + t * 0.65).toFixed(3)),
    };
  });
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
      <svg className={styles.field} viewBox="0 0 500 500" aria-hidden="true">
        <g className={styles.swirl}>
          {dots.map((dot, i) => (
            <circle
              key={i}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill={color}
              opacity={dot.opacity}
            />
          ))}
        </g>
      </svg>
      <div className={styles.content}>{children}</div>
    </div>
  );
}