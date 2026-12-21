"use client";
import { useRef, useState } from "react";
import styles from "./ElasticSlider.module.css";
export default function ElasticSlider({
  value,
  defaultValue = 50,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label = "",
  unit = "",
  accentColor = "#d6c4f2",
  trackColor = "#ffffff24",
  elasticity = 0.35,
  showValue = true,
  disabled = false,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue),
    [offset, setOffset] = useState(0),
    [dragging, setDragging] = useState(false);
  const startY = useRef(null);
  const current = Math.max(min, Math.min(max, value ?? internal));
  const progress = max > min ? (current - min) / (max - min) : 0,
    x = progress * 1000;
  const reset = () => {
    startY.current = null;
    setDragging(false);
    setOffset(0);
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        "--slider-accent": accentColor,
        "--slider-track": trackColor,
        ...style,
      }}
      data-disabled={disabled}
    >
      {(label || showValue) && (
        <div className={styles.header}>
          <span>{label}</span>
          {showValue && (
            <output>
              {current}
              {unit}
            </output>
          )}
        </div>
      )}
      <div className={styles.control} data-dragging={dragging}>
        <svg
          className={styles.track}
          viewBox="0 0 1000 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={`M 0 30 Q ${x / 2} 30 ${x} ${30 + offset} Q ${(x + 1000) / 2} 30 1000 30`}
            stroke={trackColor}
          />
          <path
            d={`M 0 30 Q ${x / 2} 30 ${x} ${30 + offset}`}
            stroke={accentColor}
          />
        </svg>
        <span
          className={styles.thumb}
          aria-hidden="true"
          style={{
            left: `${progress * 100}%`,
            transform: `translate(-50%, calc(-50% + ${offset}px))`,
          }}
        />
        <input
          type="range"
          className={styles.input}
          aria-label={label || "Value"}
          aria-valuetext={`${current}${unit}`}
          min={min}
          max={max}
          step={step}
          value={current}
          disabled={disabled || max <= min}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (value === undefined) setInternal(next);
            onChange?.(next);
          }}
          onPointerDown={(event) => {
            startY.current = event.clientY;
            setDragging(true);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (
              startY.current === null ||
              window.matchMedia("(prefers-reduced-motion: reduce)").matches
            )
              return;
            setOffset(
              Math.max(
                -18,
                Math.min(18, (event.clientY - startY.current) * elasticity),
              ),
            );
          }}
          onPointerUp={reset}
          onPointerCancel={reset}
          onLostPointerCapture={reset}
          onBlur={reset}
        />
      </div>
    </div>
  );
}