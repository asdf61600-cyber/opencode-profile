"use client";
import { useId, useState } from "react";
import styles from "./RangeWindow.module.css";
export default function RangeWindow({
  value,
  defaultValue = [25, 75],
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label = "Range",
  lowerLabel = "Minimum",
  upperLabel = "Maximum",
  color = "#c6abd7",
  disabled = false,
  formatValue,
  name,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue),
    id = useId();
  const floor = Number.isFinite(min) ? min : 0,
    ceiling = Number.isFinite(max) ? Math.max(floor, max) : 100,
    increment = Number.isFinite(step) && step > 0 ? step : 1;
  const raw = value ?? internal;
  const maxStep = Math.floor((ceiling - floor) / increment + 1e-10);
  const snap = (n) => {
    const steps = Math.max(
      0,
      Math.min(
        maxStep,
        Math.round(((Number.isFinite(n) ? n : floor) - floor) / increment),
      ),
    );
    return Number((floor + steps * increment).toFixed(12));
  };
  const lower = snap(raw[0] ?? floor),
    upper = Math.max(lower, snap(raw[1] ?? ceiling));
  const percent = (n) =>
    ceiling === floor ? 0 : ((n - floor) / (ceiling - floor)) * 100;
  const change = (index, input) => {
    const n = snap(input);
    const next =
      index === 0 ? [Math.min(n, upper), upper] : [lower, Math.max(n, lower)];
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };
  const format = (n) => (formatValue ? formatValue(n) : n);
  return (
    <div
      className={`${styles.root} ${className}`}
      role="group"
      aria-label={label}
      data-disabled={disabled}
      style={{
        "--color": color,
        "--start": `${percent(lower)}%`,
        "--end": `${percent(upper)}%`,
        ...style,
      }}
    >
      <div className={styles.header}>
        <span>{label}</span>
        <output id={`${id}-output`}>
          {format(lower)} <span aria-hidden="true">↔</span> {format(upper)}
        </output>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} aria-hidden="true" />
        <input
          aria-label={lowerLabel}
          aria-valuemin={floor}
          aria-valuemax={upper}
          data-at-end={lower === snap(ceiling)}
          aria-describedby={`${id}-output`}
          aria-valuetext={formatValue ? String(format(lower)) : undefined}
          type="range"
          className={styles.lower}
          min={floor}
          max={ceiling}
          step={increment}
          value={lower}
          disabled={disabled || floor === ceiling}
          onChange={(e) => change(0, Number(e.target.value))}
        />
        <input
          aria-label={upperLabel}
          aria-valuemin={lower}
          aria-valuemax={ceiling}
          aria-describedby={`${id}-output`}
          aria-valuetext={formatValue ? String(format(upper)) : undefined}
          type="range"
          className={styles.upper}
          min={floor}
          max={ceiling}
          step={increment}
          value={upper}
          disabled={disabled || floor === ceiling}
          onChange={(e) => change(1, Number(e.target.value))}
        />
      </div>
      <div className={styles.extents} aria-hidden="true">
        <span>{format(floor)}</span>
        <span>{format(ceiling)}</span>
      </div>
      {name && (
        <>
          <input
            type="hidden"
            name={`${name}[min]`}
            value={lower}
            disabled={disabled}
          />
          <input
            type="hidden"
            name={`${name}[max]`}
            value={upper}
            disabled={disabled}
          />
        </>
      )}
    </div>
  );
}