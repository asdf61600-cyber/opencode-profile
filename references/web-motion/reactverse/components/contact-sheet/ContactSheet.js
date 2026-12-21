"use client";
/* Plain images keep this component portable outside Next.js. */
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import styles from "./ContactSheet.module.css";
export default function ContactSheet({
  items = [],
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  accentColor = "#d5a76c",
  aspectRatio = "4 / 3",
  label = "Image gallery",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultIndex);
  const selected = Math.max(
    0,
    Math.min(items.length - 1, activeIndex ?? internal),
  );
  if (!items.length) return <div className={className} style={style} />;
  const choose = (index) => {
    if (activeIndex === undefined) setInternal(index);
    onIndexChange?.(index);
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      role="group"
      aria-label={label}
      style={{ "--accent": accentColor, ...style }}
    >
      <div className={styles.stage} style={{ aspectRatio }}>
        {items.map((item, i) => (
          <img
            key={item.id ?? i}
            className={styles.image}
            src={item.src}
            alt={i === selected ? (item.alt ?? "") : ""}
            aria-hidden={i !== selected}
            data-active={i === selected}
            loading="lazy"
            decoding="async"
          />
        ))}
        <span className={styles.counter} aria-hidden="true">
          {String(selected + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
      </div>
      <div className={styles.strip}>
        {items.map((item, i) => (
          <button
            key={item.id ?? i}
            type="button"
            className={styles.thumb}
            aria-label={item.label || item.alt || `Show image ${i + 1}`}
            aria-pressed={selected === i}
            onClick={() => choose(i)}
          >
            <img src={item.src} alt="" loading="lazy" decoding="async" />
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      {items[selected]?.caption && (
        <div className={styles.caption} aria-live="polite">
          {items[selected].caption}
        </div>
      )}
    </div>
  );
}