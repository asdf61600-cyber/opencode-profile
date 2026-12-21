"use client";
import { useState } from "react";
import styles from "./FolderPreview.module.css";
const EMPTY = [];
export default function FolderPreview({
  items = EMPTY,
  label = "",
  open,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  color = "#bca1d1",
  paperColor = "#ece4d9",
  width = 290,
  height = 350,
  className = "",
  style,
}) {
  const entries = Array.isArray(items) ? items : EMPTY;
  const [internal, setInternal] = useState(defaultOpen),
    [hovered, setHovered] = useState(false);
  const expanded = open ?? internal;
  function toggle() {
    if (open === undefined) setInternal(!expanded);
    onOpenChange?.(!expanded);
  }
  return (
    <div
      className={`${styles.root} ${className}`}
      data-open={expanded}
      data-hovered={hovered}
      style={{
        height,
        "--folder-width": `${Math.max(140, width)}px`,
        "--folder-color": color,
        "--folder-paper": paperColor,
        ...style,
      }}
    >
      <div className={styles.assembly}>
        <div className={styles.back} />
        {entries.slice(0, 5).map((item, index) => {
          const angle = (index - (Math.min(5, entries.length) - 1) / 2) * 12;
          return (
            <button
              type="button"
              key={item.id ?? index}
              className={styles.paper}
              aria-label={item.title || `Item ${index + 1}`}
              tabIndex={expanded ? 0 : -1}
              inert={!expanded}
              aria-hidden={!expanded}
              onClick={() => onSelect?.(item, index)}
              style={{
                "--paper-angle": `${angle}deg`,
                "--paper-offset": `${(index - (Math.min(5, entries.length) - 1) / 2) * 24}px`,
                "--paper-lift": `${-46 - index * 8}px`,
                zIndex: index + 1,
              }}
            >
              {item.image ? (
                <span
                  className={styles.image}
                  style={{
                    backgroundImage: `url(${JSON.stringify(item.image)})`,
                  }}
                />
              ) : (
                <span className={styles.content}>{item.content}</span>
              )}
              {item.title && (
                <span className={styles.caption}>{item.title}</span>
              )}
            </button>
          );
        })}
        <button
          type="button"
          className={styles.front}
          onClick={toggle}
          aria-label={`${expanded ? "Close" : "Open"} folder${label ? `: ${label}` : ""}`}
          aria-expanded={expanded}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          <span className={styles.grain} />
          <span className={styles.frontContent}>
            {label && <strong>{label}</strong>}
            <span className={styles.bottom}>
              <span>{String(entries.length).padStart(2, "0")}</span>
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d={expanded ? "M7 14l5-5 5 5" : "M7 10l5 5 5-5"} />
              </svg>
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}