"use client";
import { useState } from "react";
import styles from "./StackedProgress.module.css";
export default function StackedProgress({
  items = [],
  total,
  label = "",
  valueLabel = "",
  height = 38,
  gap = 5,
  background = "#27222c",
  showLegend = true,
  onSegmentClick,
  className = "",
  style,
}) {
  const [active, setActive] = useState(null);
  const sum = items.reduce(
    (n, item) => n + Math.max(0, Number(item.value) || 0),
    0,
  );
  const capacity = Math.max(sum, Number(total) || sum, 1);
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        "--height": `${height}px`,
        "--gap": `${gap}px`,
        "--background": background,
        ...style,
      }}
    >
      {(label || valueLabel) && (
        <div className={styles.header}>
          <span>{label}</span>
          <strong>{valueLabel}</strong>
        </div>
      )}
      <div
        className={styles.track}
        role="group"
        aria-label={label || undefined}
      >
        {items.map((item, i) => {
          const value = Math.max(0, Number(item.value) || 0);
          if (!value) return null;
          const props = {
            className: styles.segment,
            style: {
              flexGrow: value / capacity,
              background: item.color || "#c5aad8",
            },
            "data-muted": active !== null && active !== i,
            "aria-label": `${item.label}: ${item.value}`,
            onPointerEnter: () => setActive(i),
            onPointerLeave: () => setActive(null),
          };
          return onSegmentClick ? (
            <button
              key={item.id ?? i}
              type="button"
              {...props}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => onSegmentClick(item, i)}
            />
          ) : (
            <span key={item.id ?? i} {...props} role="img" />
          );
        })}
        {capacity > sum && (
          <span
            className={styles.remaining}
            style={{ flexGrow: (capacity - sum) / capacity }}
          />
        )}
      </div>
      {showLegend && (
        <div className={styles.legend}>
          {items.map((item, i) => (
            <span key={item.id ?? i} data-active={active === i}>
              <i style={{ background: item.color || "#c5aad8" }} />
              {item.label}
              <strong>{item.value}</strong>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}