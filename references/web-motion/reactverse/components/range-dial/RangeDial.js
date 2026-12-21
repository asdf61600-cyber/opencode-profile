"use client";
import { useRef, useState } from "react";
import styles from "./RangeDial.module.css";
export default function RangeDial({
  value,
  defaultValue = 50,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
  label = "",
  size = 240,
  accentColor = "#d4baf1",
  trackColor = "#ffffff16",
  disabled = false,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue);
  const input = useRef(null);
  const blocked = disabled || max <= min;
  const current = Math.max(min, Math.min(max, Number(value ?? internal) || 0));
  const ratio = max > min ? (current - min) / (max - min) : 0;
  const circumference = 2 * Math.PI * 88;
  const angle = ((135 + ratio * 270) * Math.PI) / 180;
  function update(next) {
    if (blocked) return;
    const increment = Math.max(0.0001, step);
    const snapped = Math.max(
      min,
      Math.min(
        max,
        Number(
          (min + Math.round((next - min) / increment) * increment).toFixed(6),
        ),
      ),
    );
    if (value === undefined) setInternal(snapped);
    onChange?.(snapped);
  }
  function fromPointer(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    let degrees =
      ((Math.atan2(
        event.clientY - rect.top - rect.height / 2,
        event.clientX - rect.left - rect.width / 2,
      ) *
        180) /
        Math.PI -
        135 +
        360) %
      360;
    if (degrees > 270) degrees = degrees > 315 ? 0 : 270;
    update(min + (degrees / 270) * (max - min));
  }
  return (
    <div
      className={`${styles.root} ${className}`}
      data-disabled={blocked}
      style={{ width: size, "--dial-accent": accentColor, ...style }}
      onPointerDown={(event) => {
        if (blocked || event.button !== 0) return;
        input.current?.focus({ preventScroll: true });
        event.currentTarget.setPointerCapture(event.pointerId);
        fromPointer(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId))
          fromPointer(event);
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId))
          event.currentTarget.releasePointerCapture(event.pointerId);
      }}
    >
      <input
        ref={input}
        className={styles.input}
        type="range"
        min={min}
        max={max}
        step={Math.max(0.0001, step)}
        value={current}
        disabled={blocked}
        onChange={(event) => update(Number(event.target.value))}
        aria-label={label || "Value"}
        aria-valuetext={`${current}${unit}`}
      />
      <svg className={styles.ring} viewBox="0 0 220 220" aria-hidden="true">
        <circle
          cx="110"
          cy="110"
          r="88"
          fill="none"
          stroke={trackColor}
          strokeWidth="7"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          transform="rotate(135 110 110)"
          strokeLinecap="round"
        />
        <circle
          cx="110"
          cy="110"
          r="88"
          fill="none"
          stroke={accentColor}
          strokeWidth="7"
          strokeDasharray={`${circumference * 0.75 * ratio} ${circumference}`}
          transform="rotate(135 110 110)"
          strokeLinecap="round"
          opacity={ratio === 0 ? 0 : 1}
        />
        {Array.from({ length: 31 }, (_, i) => {
          const a = ((135 + i * 9) * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={(110 + Math.cos(a) * 70).toFixed(3)}
              y1={(110 + Math.sin(a) * 70).toFixed(3)}
              x2={(110 + Math.cos(a) * 74).toFixed(3)}
              y2={(110 + Math.sin(a) * 74).toFixed(3)}
              stroke={i / 30 <= ratio ? accentColor : trackColor}
              strokeWidth="1.5"
            />
          );
        })}
        <circle
          cx={(110 + Math.cos(angle) * 88).toFixed(3)}
          cy={(110 + Math.sin(angle) * 88).toFixed(3)}
          r="8"
          fill={accentColor}
          stroke="#1c1822"
          strokeWidth="3"
        />
      </svg>
      <div className={styles.center} aria-hidden="true">
        {label && <span className={styles.label}>{label}</span>}
        <span className={styles.value}>
          {current}
          <small>{unit}</small>
        </span>
      </div>
      <div className={styles.limits} aria-hidden="true">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}