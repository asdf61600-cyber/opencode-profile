"use client";
import { useState } from "react";
import styles from "./BeforeAfterReveal.module.css";
export default function BeforeAfterReveal({
  before = "",
  after = "",
  beforeAlt = "",
  afterAlt = "",
  beforeLabel = "Before",
  afterLabel = "After",
  value,
  defaultValue = 50,
  onChange,
  height = 360,
  borderRadius = 18,
  handleColor = "#ffffff",
  label = "Image comparison",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue);
  const position = Math.max(0, Math.min(100, value ?? internal));
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        height,
        borderRadius,
        "--reveal-position": `${position}%`,
        "--reveal-handle": handleColor,
        ...style,
      }}
    >
      <div
        className={styles.image}
        role={afterAlt ? "img" : undefined}
        aria-label={afterAlt || undefined}
        style={{
          backgroundImage: after ? `url(${JSON.stringify(after)})` : undefined,
        }}
      />
      <div
        className={`${styles.image} ${styles.before}`}
        role={beforeAlt ? "img" : undefined}
        aria-label={beforeAlt || undefined}
        style={{
          backgroundImage: before
            ? `url(${JSON.stringify(before)})`
            : undefined,
        }}
      />
      {beforeLabel && (
        <span className={`${styles.label} ${styles.beforeLabel}`}>
          {beforeLabel}
        </span>
      )}
      {afterLabel && (
        <span className={`${styles.label} ${styles.afterLabel}`}>
          {afterLabel}
        </span>
      )}
      <div className={styles.divider} aria-hidden="true">
        <span>
          ‹<i />›
        </span>
      </div>
      <input
        className={styles.input}
        type="range"
        min="0"
        max="100"
        step="1"
        value={position}
        aria-label={label}
        aria-valuetext={`${position}% ${beforeLabel || "before"}`}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (value === undefined) setInternal(next);
          onChange?.(next);
        }}
      />
    </div>
  );
}