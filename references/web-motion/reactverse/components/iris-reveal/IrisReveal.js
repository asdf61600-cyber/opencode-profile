"use client";
import { useState } from "react";
import styles from "./IrisReveal.module.css";
export default function IrisReveal({
  src = "",
  alt = "",
  cover,
  open,
  defaultOpen = false,
  onOpenChange,
  color = "#1c2430",
  inkColor = "#d6e0e7",
  duration = 900,
  aspectRatio = "4 / 3",
  label = "Toggle image reveal",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultOpen);
  const expanded = open ?? internal;
  return (
    <div
      className={`${styles.root} ${className}`}
      data-open={expanded}
      style={{
        aspectRatio,
        background: color,
        color: inkColor,
        "--duration": `${Math.max(0, duration)}ms`,
        ...style,
      }}
    >
      <div className={styles.cover} aria-hidden={expanded} inert={expanded}>
        {cover}
      </div>
      <div
        className={styles.reveal}
        role="img"
        aria-label={alt}
        aria-hidden={!expanded}
        style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
      />
      <div className={styles.rings} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <button
        type="button"
        className={styles.trigger}
        aria-label={label}
        aria-expanded={expanded}
        onClick={() => {
          const next = !expanded;
          if (open === undefined) setInternal(next);
          onOpenChange?.(next);
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7" stroke="currentColor" />
          <path d="m9 8 6 4-6 4V8Z" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}