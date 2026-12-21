"use client";
import { useState } from "react";
import styles from "./PathStepper.module.css";
export default function PathStepper({
  items = [],
  activeIndex,
  defaultIndex = 0,
  onStepChange,
  color = "#b1c5cc",
  label = "Progress",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultIndex);
  const current = Math.max(
    0,
    Math.min(items.length - 1, activeIndex ?? internal),
  );
  return (
    <nav
      className={`${styles.root} ${className}`}
      aria-label={label}
      style={{ "--color": color, ...style }}
    >
      <ol className={styles.list}>
        {items.map((item, i) => (
          <li
            key={item.id ?? i}
            className={styles.step}
            data-state={
              i < current ? "complete" : i === current ? "active" : "pending"
            }
          >
            <button
              type="button"
              disabled={item.disabled}
              aria-current={i === current ? "step" : undefined}
              onClick={() => {
                if (activeIndex === undefined) setInternal(i);
                onStepChange?.(i, item);
              }}
            >
              <span className={styles.marker} aria-hidden="true">
                {i < current ? (
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                    <path
                      d="m3 8 3 3 7-7"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </svg>
                ) : (
                  String(i + 1).padStart(2, "0")
                )}
              </span>
              <span className={styles.copy}>
                <span className={styles.title}>{item.label}</span>
                {item.description && (
                  <span className={styles.description}>{item.description}</span>
                )}
              </span>
              <span className={styles.indicator} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}