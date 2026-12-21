"use client";
/* Plain images keep this component portable outside Next.js. */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import styles from "./LightboxGallery.module.css";
export default function LightboxGallery({
  items = [],
  columns = 3,
  gap = 10,
  radius = 8,
  color = "#d6bb9c",
  label = "Image collection",
  closeLabel = "Close gallery",
  previousLabel = "Previous image",
  nextLabel = "Next image",
  onIndexChange,
  className = "",
  style,
}) {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const active = index !== null && items.length > 0;
  const current = Math.max(0, Math.min(items.length - 1, index ?? 0));
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (active && !el.open) el.showModal();
    else if (!active && el.open) el.close();
  }, [active]);
  const choose = (i) => {
    setIndex(i);
    onIndexChange?.(i);
  };
  const advance = (offset) =>
    choose((current + offset + items.length) % items.length);
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        "--columns": Math.max(1, Math.min(6, Math.round(columns))),
        "--gap": `${Math.max(0, gap)}px`,
        "--radius": `${Math.max(0, radius)}px`,
        "--color": color,
        ...style,
      }}
    >
      <div className={styles.grid} role="group" aria-label={label}>
        {items.map((item, i) => (
          <button
            className={styles.tile}
            key={item.id ?? i}
            type="button"
            aria-label={item.label || item.alt || `Open image ${i + 1}`}
            onClick={() => choose(i)}
          >
            <img src={item.src} alt="" loading="lazy" decoding="async" />
            <span className={styles.expand} aria-hidden="true">
              ↗
            </span>
            {item.caption && (
              <span className={styles.tileCaption}>{item.caption}</span>
            )}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={label}
        onCancel={() => setIndex(null)}
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIndex(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            advance(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            advance(-1);
          }
        }}
      >
        {active && (
          <div className={styles.viewer}>
            <div className={styles.toolbar}>
              <span>
                {String(current + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label={closeLabel}
                onClick={() => setIndex(null)}
              >
                ×
              </button>
            </div>
            <img
              key={items[current].id ?? current}
              className={styles.fullImage}
              src={items[current].src}
              alt={items[current].alt ?? ""}
            />
            <div className={styles.footer}>
              <button
                type="button"
                disabled={items.length < 2}
                aria-label={previousLabel}
                onClick={() => advance(-1)}
              >
                ←
              </button>
              <span aria-live="polite">{items[current].caption}</span>
              <button
                type="button"
                disabled={items.length < 2}
                aria-label={nextLabel}
                onClick={() => advance(1)}
              >
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}