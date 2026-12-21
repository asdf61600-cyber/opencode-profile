"use client";
import { useState } from "react";
import styles from "./AvatarCluster.module.css";
const EMPTY = [];
export default function AvatarCluster({
  items = EMPTY,
  onSelect,
  activeIndex,
  onActiveChange,
  size = 58,
  overlap = 16,
  borderColor = "#18151c",
  accentColor = "#d5bee8",
  className = "",
  style,
}) {
  const entries = Array.isArray(items) ? items : EMPTY;
  const [internal, setInternal] = useState(null);
  const active = activeIndex === undefined ? internal : activeIndex;
  function setActive(index) {
    if (activeIndex === undefined) setInternal(index);
    onActiveChange?.(index);
  }
  if (!entries.length) return null;
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        "--avatar-size": `${Math.max(28, size)}px`,
        "--avatar-overlap": `${Math.max(0, Math.min(size * 0.65, overlap))}px`,
        "--avatar-border": borderColor,
        "--avatar-accent": accentColor,
        ...style,
      }}
    >
      {entries.map((item, index) => (
        <div
          key={item.id ?? index}
          className={styles.person}
          data-active={active === index}
          onPointerEnter={() => setActive(index)}
          onPointerLeave={() => setActive(null)}
        >
          <button
            type="button"
            className={styles.avatar}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
            onClick={() => onSelect?.(item, index)}
            aria-label={item.name || `Person ${index + 1}`}
            style={{
              background: item.color || "#686073",
              backgroundImage: item.image
                ? `url(${JSON.stringify(item.image)})`
                : undefined,
            }}
          >
            {!item.image && (
              <span>
                {item.initials ??
                  String(item.name ?? "")
                    .split(/\s+/)
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")}
              </span>
            )}
          </button>
          {item.name && (
            <span className={styles.tooltip} aria-hidden="true">
              <strong>{item.name}</strong>
              {item.description && <small>{item.description}</small>}
              <i />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}