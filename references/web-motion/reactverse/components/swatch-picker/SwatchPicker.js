"use client";
import { useId, useState } from "react";
import styles from "./SwatchPicker.module.css";
export default function SwatchPicker({
  items = [],
  value,
  defaultValue,
  onValueChange,
  label = "Choose a colour",
  size = 48,
  className = "",
  style,
}) {
  const id = useId();
  const [internal, setInternal] = useState(defaultValue);
  const selected =
    value ?? internal ?? items.find((item) => !item.disabled)?.value;
  if (!items.length) return null;
  return (
    <fieldset
      className={`${styles.root} ${className}`}
      style={{ "--size": `${Math.max(28, size)}px`, ...style }}
    >
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.swatches}>
        {items.map((item) => (
          <label
            key={item.value}
            className={styles.option}
            data-selected={selected === item.value}
            data-disabled={Boolean(item.disabled)}
          >
            <input
              type="radio"
              name={id}
              value={item.value}
              checked={selected === item.value}
              disabled={item.disabled}
              onChange={() => {
                if (value === undefined) setInternal(item.value);
                onValueChange?.(item.value);
              }}
              aria-label={item.label}
            />
            <span className={styles.chip} style={{ background: item.color }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="m6 12 4 4 8-8"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className={styles.name}>{item.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}