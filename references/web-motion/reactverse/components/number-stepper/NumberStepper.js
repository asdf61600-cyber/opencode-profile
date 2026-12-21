"use client";
import { useId, useState } from "react";
import styles from "./NumberStepper.module.css";
export default function NumberStepper({
  value,
  defaultValue = 1,
  onValueChange,
  min = 0,
  max = 99,
  step = 1,
  label = "Quantity",
  disabled = false,
  color = "#e7c9a6",
  background = "#27221e",
  decreaseLabel = "Decrease",
  increaseLabel = "Increase",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue),
    id = useId();
  const lower = Number.isFinite(min) ? min : 0,
    upper = Math.max(lower, Number.isFinite(max) ? max : 99),
    increment = Number.isFinite(step) && step > 0 ? step : 1;
  const clamp = (n) =>
    Math.min(upper, Math.max(lower, Number.isFinite(n) ? n : lower));
  const current = clamp(value ?? internal);
  const update = (next) => {
    if (disabled) return;
    const result = clamp(+next.toFixed(10));
    if (result === current) return;
    if (value === undefined) setInternal(result);
    onValueChange?.(result);
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{ "--accent": color, "--surface": background, ...style }}
      data-disabled={disabled}
    >
      {label && (
        <span id={id} className={styles.label}>
          {label}
        </span>
      )}
      <div className={styles.control}>
        <button
          type="button"
          aria-label={decreaseLabel}
          disabled={disabled || current <= lower}
          onClick={() => update(current - increment)}
        >
          −
        </button>
        <div
          className={styles.viewport}
          role="spinbutton"
          tabIndex={disabled ? -1 : 0}
          aria-label={label || "Value"}
          aria-valuemin={lower}
          aria-valuemax={upper}
          aria-valuenow={current}
          aria-disabled={disabled}
          onKeyDown={(e) => {
            const actions = {
              ArrowUp: current + increment,
              ArrowRight: current + increment,
              ArrowDown: current - increment,
              ArrowLeft: current - increment,
              Home: lower,
              End: upper,
            };
            if (e.key in actions) {
              e.preventDefault();
              update(actions[e.key]);
            }
          }}
        >
          <span key={current} className={styles.number}>
            {current}
          </span>
        </div>
        <button
          type="button"
          aria-label={increaseLabel}
          disabled={disabled || current >= upper}
          onClick={() => update(current + increment)}
        >
          +
        </button>
      </div>
    </div>
  );
}