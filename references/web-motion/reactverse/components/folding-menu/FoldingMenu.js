"use client";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./FoldingMenu.module.css";
export default function FoldingMenu({
  items = [],
  trigger,
  open,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  label = "Navigation",
  color = "#c1b1d4",
  background = "#29242f",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultOpen),
    id = useId(),
    root = useRef(null),
    button = useRef(null);
  const expanded = open ?? internal;
  const change = (next) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  useEffect(() => {
    if (!expanded) return;
    const outside = (e) => {
      if (!root.current?.contains(e.target)) {
        if (open === undefined) setInternal(false);
        onOpenChange?.(false);
      }
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [expanded, open, onOpenChange]);
  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      style={{ "--color": color, "--background": background, ...style }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && expanded) {
          change(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        className={styles.trigger}
        aria-label={typeof trigger === "string" ? undefined : label}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => change(!expanded)}
      >
        {trigger}
        <span aria-hidden="true">{expanded ? "−" : "+"}</span>
      </button>
      <div className={styles.collapse} data-open={expanded}>
        <nav
          id={id}
          className={styles.menu}
          aria-label={label}
          aria-hidden={!expanded}
          inert={!expanded}
        >
          {items.map((item, i) => (
            <a
              key={item.id ?? i}
              href={item.href}
              className={styles.item}
              style={{ "--delay": `${i * 35}ms` }}
              onClick={(e) => {
                onSelect?.(item, e);
                if (!e.defaultPrevented) change(false);
              }}
            >
              <span className={styles.number} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                {item.label}
                {item.description && <small>{item.description}</small>}
              </span>
              <span className={styles.arrow} aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}