"use client";
import { useId, useState } from "react";
import styles from "./LiquidToggle.module.css";
export default function LiquidToggle({
  checked,
  defaultChecked = false,
  onChange,
  label = "",
  activeColor = "#c6b3df",
  inactiveColor = "#39313f",
  thumbColor = "#f7f0fc",
  disabled = false,
  size = 1,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked ?? internal;
  const id = useId().replaceAll(":", "");
  return (
    <label
      className={`${styles.root} ${className}`}
      data-checked={on}
      data-disabled={disabled}
      style={{
        "--liquid-on": activeColor,
        "--liquid-off": inactiveColor,
        "--liquid-thumb": thumbColor,
        "--liquid-size": Math.max(0.6, Math.min(2, size)),
        ...style,
      }}
    >
      <input
        type="checkbox"
        role="switch"
        checked={on}
        disabled={disabled}
        aria-label={label || "Toggle"}
        onChange={(event) => {
          if (checked === undefined) setInternal(event.target.checked);
          onChange?.(event.target.checked);
        }}
      />
      <svg className={styles.filter} aria-hidden="true">
        <defs>
          <filter id={id}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.liquid} style={{ filter: `url(#${id})` }}>
          <span className={styles.thumb} />
          <span className={styles.drop} />
        </span>
        <span className={styles.offMark} />
        <span className={styles.onMark} />
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}