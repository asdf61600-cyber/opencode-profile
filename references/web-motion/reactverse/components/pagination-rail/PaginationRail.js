"use client";
import { useState } from "react";
import styles from "./PaginationRail.module.css";
export default function PaginationRail({
  page,
  defaultPage = 1,
  onPageChange,
  count = 1,
  visiblePages = 5,
  color = "#c5b69f",
  label = "Pagination",
  previousLabel = "Previous page",
  nextLabel = "Next page",
  formatLabel,
  disabled = false,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultPage),
    total = Math.max(1, Math.floor(count)),
    current = Math.max(1, Math.min(total, Math.round(page ?? internal))),
    shown = Math.max(1, Math.min(total, Math.floor(visiblePages))),
    start = Math.max(
      1,
      Math.min(total - shown + 1, current - Math.floor(shown / 2)),
    );
  const select = (n) => {
    if (page === undefined) setInternal(n);
    onPageChange?.(n);
  };
  return (
    <nav
      className={`${styles.root} ${className}`}
      aria-label={label}
      style={{ "--color": color, ...style }}
    >
      <button
        type="button"
        className={styles.arrow}
        aria-label={previousLabel}
        disabled={disabled || current === 1}
        onClick={() => select(current - 1)}
      >
        ←
      </button>
      <div className={styles.pages}>
        {Array.from({ length: shown }, (_, i) => start + i).map((n) => (
          <button
            key={n}
            type="button"
            aria-current={n === current ? "page" : undefined}
            aria-label={formatLabel ? formatLabel(n) : `Page ${n}`}
            disabled={disabled}
            onClick={() => select(n)}
          >
            {String(n).padStart(2, "0")}
          </button>
        ))}
      </div>
      <button
        type="button"
        className={styles.arrow}
        aria-label={nextLabel}
        disabled={disabled || current === total}
        onClick={() => select(current + 1)}
      >
        →
      </button>
    </nav>
  );
}