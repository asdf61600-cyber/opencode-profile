"use client";
import { useState } from "react";
import styles from "./MagnifyingDock.module.css";
export default function MagnifyingDock({
  items = [],
  onSelect,
  activeId,
  size = 48,
  magnification = 1.55,
  background = "#27232dcc",
  label = "Application dock",
  className = "",
  style,
}) {
  const [hover, setHover] = useState(null);
  const [focus, setFocus] = useState(null);
  const selected = focus ?? hover;
  if (!items.length) return null;
  return (
    <div
      className={`${styles.root} ${className}`}
      role="group"
      aria-label={label}
      style={{ "--size": `${Math.max(28, size)}px`, background, ...style }}
      onPointerLeave={() => setHover(null)}
    >
      {items.map((item, i) => {
        const distance = selected === null ? 99 : Math.abs(i - selected);
        const scale =
          distance === 0
            ? Math.max(1, magnification)
            : distance === 1
              ? 1 + (Math.max(1, magnification) - 1) * 0.35
              : 1;
        return (
          <button
            type="button"
            key={item.id ?? i}
            aria-label={item.label}
            aria-current={activeId === item.id ? "page" : undefined}
            disabled={item.disabled}
            onPointerEnter={() => {
              setHover(i);
              setFocus(null);
            }}
            onFocus={() => setFocus(i)}
            onBlur={() => setFocus(null)}
            onClick={() => onSelect?.(item, i)}
            className={styles.item}
            style={{ "--scale": scale, "--color": item.color || "#a899bd" }}
          >
            <span className={styles.icon} aria-hidden="true">
              {item.icon ?? item.label?.slice(0, 1)}
            </span>
            <span
              className={styles.tooltip}
              aria-hidden="true"
              data-visible={selected === i}
            >
              {item.label}
            </span>
            {activeId === item.id && (
              <i className={styles.dot} aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}