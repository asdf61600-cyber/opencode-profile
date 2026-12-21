"use client";
import { useState } from "react";
import styles from "./RolodexGallery.module.css";
export default function RolodexGallery({
  items = [],
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  width = 360,
  height = 320,
  color = "#d9cbb6",
  inkColor = "#30271f",
  duration = 650,
  label = "Image card file",
  previousLabel = "Previous image",
  nextLabel = "Next image",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultIndex);
  if (!items.length) return null;
  const index =
    ((Math.round(activeIndex ?? internal) % items.length) + items.length) %
    items.length;
  const select = (next) => {
    const normalized = (next + items.length) % items.length;
    if (activeIndex === undefined) setInternal(normalized);
    onIndexChange?.(normalized, items[normalized]);
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      role="region"
      aria-label={label}
      style={{
        width,
        maxWidth: "100%",
        "--height": `${Math.max(160, height)}px`,
        "--paper": color,
        "--ink": inkColor,
        "--duration": `${Math.max(0, duration)}ms`,
        ...style,
      }}
    >
      <div className={styles.deck}>
        {items.map((item, i) => {
          const position = (i - index + items.length) % items.length;
          return (
            <div
              key={item.id ?? i}
              className={styles.card}
              aria-hidden={position !== 0}
              inert={position !== 0}
              style={{
                "--position": Math.min(position, 4),
                zIndex: items.length - position,
                opacity: position < 4 ? 1 : 0,
              }}
            >
              <div
                className={styles.photo}
                role="img"
                aria-label={item.alt || ""}
                style={{
                  backgroundImage: `url(${JSON.stringify(item.image || "")})`,
                }}
              />
              <div className={styles.caption}>
                {item.title}
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </div>
            </div>
          );
        })}
        <i className={styles.ring} aria-hidden="true" />
        <i className={styles.ring} aria-hidden="true" />
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label={previousLabel}
          disabled={items.length < 2}
          onClick={() => select(index - 1)}
        >
          ←
        </button>
        <span aria-live="polite" aria-atomic="true">
          {index + 1} / {items.length}
        </span>
        <button
          type="button"
          aria-label={nextLabel}
          disabled={items.length < 2}
          onClick={() => select(index + 1)}
        >
          →
        </button>
      </div>
    </div>
  );
}