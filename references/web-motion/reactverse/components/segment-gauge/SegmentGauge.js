"use client";
import styles from "./SegmentGauge.module.css";
export default function SegmentGauge({
  value = 0,
  min = 0,
  max = 100,
  segments = 36,
  label = "Progress",
  unit = "",
  formatValue,
  color = "#d5b37e",
  trackColor = "#3a352d",
  size = 240,
  className = "",
  style,
}) {
  const low = Number.isFinite(min) ? min : 0,
    high = Number.isFinite(max) ? Math.max(low, max) : 100,
    current = Math.max(low, Math.min(high, value)),
    n = Math.max(8, Math.min(80, Math.round(segments))),
    fraction = high === low ? 0 : (current - low) / (high - low),
    active = Math.round(fraction * n);
  return (
    <div
      className={`${styles.root} ${className}`}
      role="meter"
      aria-label={label}
      aria-valuemin={low}
      aria-valuemax={high}
      aria-valuenow={current}
      aria-valuetext={formatValue ? String(formatValue(current)) : undefined}
      style={{ width: size, "--color": color, "--track": trackColor, ...style }}
    >
      <svg viewBox="0 0 240 200" className={styles.dial} aria-hidden="true">
        {Array.from({ length: n }, (_, i) => {
          const a = ((-225 + (i / (n - 1)) * 270) * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={(120 + 80 * Math.cos(a)).toFixed(3)}
              y1={(115 + 80 * Math.sin(a)).toFixed(3)}
              x2={(120 + 96 * Math.cos(a)).toFixed(3)}
              y2={(115 + 96 * Math.sin(a)).toFixed(3)}
              className={styles.segment}
              data-active={i < active}
            />
          );
        })}
        <path
          d="M70 165a71 71 0 1 1 100 0"
          fill="none"
          stroke="var(--track)"
          strokeWidth=".6"
        />
      </svg>
      <div className={styles.readout} aria-hidden="true">
        <span className={styles.label}>{label}</span>
        <strong>
          {formatValue ? formatValue(current) : current}
          <small>{unit}</small>
        </strong>
      </div>
      <div className={styles.bounds} aria-hidden="true">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}