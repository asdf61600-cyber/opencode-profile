"use client";
import { useState } from "react";
import styles from "./ToggleBoard.module.css";
export default function ToggleBoard({
  items = [],
  value,
  defaultValue = [],
  onValueChange,
  columns = 3,
  color = "#d7a877",
  label = "Options",
  disabled = false,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue);
  const selected = value ?? internal;
  const toggle = (id) => {
    const next = selected.includes(id)
      ? selected.filter((v) => v !== id)
      : [...selected, id];
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      role="group"
      aria-label={label}
      style={{
        "--columns": Math.max(1, Math.min(6, Math.round(columns))),
        "--color": color,
        ...style,
      }}
    >
      {items.map((item, i) => (
        <button
          key={item.value ?? i}
          type="button"
          className={styles.key}
          disabled={disabled || item.disabled}
          aria-pressed={selected.includes(item.value)}
          onClick={() => toggle(item.value)}
        >
          <i aria-hidden="true" />
          {item.icon && (
            <span className={styles.icon} aria-hidden="true">
              {item.icon}
            </span>
          )}
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}