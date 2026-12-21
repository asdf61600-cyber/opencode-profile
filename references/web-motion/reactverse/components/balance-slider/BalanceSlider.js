"use client";
import { useId, useState } from "react";
import styles from "./BalanceSlider.module.css";
export default function BalanceSlider({
  value,
  defaultValue = 50,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label = "Balance",
  color = "#ddba80",
  disabled = false,
  showValue = true,
  formatValue,
  name,
  className = "",
  style,
}) {
  const id = useId();
  const [internal, setInternal] = useState(defaultValue);
  const lower = Number.isFinite(min) ? min : 0,
    upper = Number.isFinite(max) ? Math.max(lower, max) : 100;
  const current = Math.max(lower, Math.min(upper, value ?? internal));
  const fraction = upper === lower ? 0.5 : (current - lower) / (upper - lower);
  return (
    <div
      className={`${styles.root} ${className}`}
      data-disabled={disabled}
      style={{
        "--color": color,
        "--angle": `${(fraction - 0.5) * 24}deg`,
        "--position": `${fraction * 100}%`,
        ...style,
      }}
    >
      <div className={styles.header}>
        <label htmlFor={id}>{label}</label>
        {showValue && (
          <output htmlFor={id}>
            {formatValue ? formatValue(current) : current}
          </output>
        )}
      </div>
      <div className={styles.mechanism} aria-hidden="true">
        <div className={styles.beam}>
          <i className={styles.weight} />
          <i className={styles.ticks} />
        </div>
        <i className={styles.pivot} />
        <i className={styles.base} />
      </div>
      <input
        id={id}
        name={name}
        aria-label={label}
        className={styles.input}
        type="range"
        min={lower}
        max={upper}
        step={step > 0 ? step : 1}
        value={current}
        disabled={disabled || lower === upper}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (value === undefined) setInternal(next);
          onValueChange?.(next);
        }}
      />
    </div>
  );
}