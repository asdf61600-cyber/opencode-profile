"use client";
import { useState } from "react";
import styles from "./PolaroidFan.module.css";
const EMPTY = [];
export default function PolaroidFan({
  items = EMPTY,
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  onSelect,
  cardWidth = 180,
  spread = 42,
  rotation = 12,
  paperColor = "#eee6d9",
  inkColor = "#473d3b",
  height = 360,
  className = "",
  style,
}) {
  const entries = Array.isArray(items) ? items : EMPTY;
  const [internal, setInternal] = useState(defaultIndex);
  const current = Math.max(
    0,
    Math.min(entries.length - 1, activeIndex ?? internal),
  );
  function select(index) {
    if (activeIndex === undefined) setInternal(index);
    if (index !== current) onIndexChange?.(index);
  }
  if (!entries.length) return null;
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        height,
        "--fan-width": `${Math.max(80, cardWidth)}px`,
        "--fan-paper": paperColor,
        "--fan-ink": inkColor,
        "--fan-spread": `${Math.max(0, spread)}px`,
        "--fan-gaps": Math.max(1, entries.length - 1),
        ...style,
      }}
    >
      {entries.map((item, index) => {
        const offset = index - (entries.length - 1) / 2;
        const selected = index === current;
        return (
          <button
            key={item.id ?? index}
            type="button"
            className={styles.card}
            aria-label={item.title || item.alt || `Image ${index + 1}`}
            aria-pressed={selected}
            onPointerEnter={() => select(index)}
            onFocus={() => select(index)}
            onClick={() => {
              select(index);
              onSelect?.(item, index);
            }}
            onKeyDown={(event) => {
              if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
              event.preventDefault();
              const next =
                (index +
                  (event.key === "ArrowRight" ? 1 : -1) +
                  entries.length) %
                entries.length;
              event.currentTarget.parentElement.children[next]?.focus();
            }}
            style={{
              zIndex: selected ? entries.length + 1 : index + 1,
              "--fan-offset": offset,
              transform: `translate(calc(-50% + var(--fan-offset) * var(--fan-step)),${selected ? -24 : Math.abs(offset) * 7}px) rotate(${selected ? 0 : offset * rotation}deg) scale(${selected ? 1.04 : 0.94})`,
            }}
          >
            <span
              className={styles.photo}
              style={{
                backgroundImage: item.image
                  ? `url(${JSON.stringify(item.image)})`
                  : undefined,
              }}
            />
            <span className={styles.caption}>{item.title}</span>
          </button>
        );
      })}
    </div>
  );
}