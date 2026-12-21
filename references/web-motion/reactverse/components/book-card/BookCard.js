"use client";
import { useState } from "react";
import styles from "./BookCard.module.css";
export default function BookCard({
  cover,
  children,
  coverImage = "",
  color = "#9b7465",
  paperColor = "#eee5d6",
  inkColor = "#332a27",
  open,
  defaultOpen = false,
  onOpenChange,
  width = 220,
  height = 360,
  label = "Open or close book",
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
        height,
        "--width": `${width}px`,
        "--cover": color,
        "--paper": paperColor,
        "--ink": inkColor,
        ...style,
      }}
    >
      <div className={styles.book}>
        <div className={styles.pages} inert={!expanded} aria-hidden={!expanded}>
          {children}
        </div>
        <div className={styles.cover}>
          <div
            className={styles.front}
            style={{
              backgroundImage: coverImage
                ? `linear-gradient(transparent,#0004),url(${JSON.stringify(coverImage)})`
                : undefined,
            }}
            inert={expanded}
            aria-hidden={expanded}
          >
            {cover}
          </div>
          <div className={styles.back} aria-hidden="true" />
        </div>
      </div>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => {
          const next = !expanded;
          if (open === undefined) setInternal(next);
          onOpenChange?.(next);
        }}
        aria-label={label}
        aria-expanded={expanded}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 5h6c2 0 2 2 2 2s0-2 2-2h6v14h-6c-2 0-2 1-2 1s0-1-2-1H4V5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M12 7v13" stroke="currentColor" />
        </svg>
      </button>
    </div>
  );
}