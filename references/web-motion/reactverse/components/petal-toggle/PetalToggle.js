"use client";
import { useState } from "react";
import styles from "./PetalToggle.module.css";
export default function PetalToggle({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label = "Toggle",
  disabled = false,
  color = "#deb78c",
  inactiveColor = "#847a92",
  size = 80,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultChecked),
    selected = checked ?? internal;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={selected}
      aria-label={label}
      disabled={disabled}
      className={`${styles.root} ${className}`}
      data-checked={selected}
      style={{
        "--color": color,
        "--inactive": inactiveColor,
        width: Math.max(44, size),
        height: Math.max(44, size),
        ...style,
      }}
      onClick={() => {
        if (checked === undefined) setInternal(!selected);
        onCheckedChange?.(!selected);
      }}
    >
      <span className={styles.flower} aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <i
            key={i}
            className={styles.petal}
            style={{ "--angle": `${i * 45}deg`, "--delay": `${i * 18}ms` }}
          />
        ))}
        <span className={styles.centre}>
          <span />
        </span>
      </span>
    </button>
  );
}