"use client";
import { useId, useState } from "react";
import styles from "./ConstellationRating.module.css";
export default function ConstellationRating({
  value,
  defaultValue = 0,
  onValueChange,
  count = 5,
  color = "#d8b77e",
  label = "Rating",
  formatLabel,
  disabled = false,
  name,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue),
    [hover, setHover] = useState(null),
    id = useId();
  const n = Math.max(1, Math.min(10, Math.round(count))),
    selected = Math.max(0, Math.min(n, Math.round(value ?? internal))),
    lit = hover ?? selected;
  return (
    <fieldset
      className={`${styles.root} ${className}`}
      disabled={disabled}
      style={{ "--color": color, ...style }}
      onPointerLeave={() => setHover(null)}
    >
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.stars}>
        {Array.from({ length: n }, (_, i) => (
          <label
            className={styles.option}
            key={i}
            data-lit={i < lit}
            onPointerEnter={(event) => {
              if (!disabled && event.pointerType !== "touch") setHover(i + 1);
            }}
          >
            <input
              type="radio"
              name={name ?? id}
              value={i + 1}
              checked={selected === i + 1}
              aria-label={
                formatLabel ? formatLabel(i + 1, n) : `${i + 1} of ${n}`
              }
              onChange={() => {
                setHover(null);
                if (value === undefined) setInternal(i + 1);
                onValueChange?.(i + 1);
              }}
            />
            <svg viewBox="0 0 32 32" className={styles.star} aria-hidden="true">
              <path d="m16 3 3.8 8.5 9.2 1-6.8 6.3 1.9 9.2-8.1-4.7-8.1 4.7 1.9-9.2L3 12.5l9.2-1Z" />
            </svg>
            <i aria-hidden="true" />
          </label>
        ))}
      </div>
    </fieldset>
  );
}