"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./RadialMenu.module.css";
const EMPTY = [];
export default function RadialMenu({
  items = EMPTY,
  open,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  radius = 90,
  startAngle = -90,
  sweepAngle = 360,
  buttonSize = 48,
  accentColor = "#e1d1f3",
  itemBackground = "#2c2635",
  label = "Toggle actions",
  triggerIcon,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultOpen);
  const rootRef = useRef(null),
    triggerRef = useRef(null),
    itemRefs = useRef([]);
  const entries = Array.isArray(items) ? items : EMPTY,
    expanded = open ?? internal;
  const change = (next) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  useEffect(() => {
    if (!expanded) return;
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        if (open === undefined) setInternal(false);
        onOpenChange?.(false);
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [expanded, open, onOpenChange]);
  if (!entries.length) return null;
  const diameter = Math.max(0, radius) * 2 + buttonSize + 28;
  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className}`}
      style={{
        width: diameter,
        height: diameter,
        "--radial-size": `${buttonSize}px`,
        "--radial-accent": accentColor,
        "--radial-background": itemBackground,
        ...style,
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) {
          event.preventDefault();
          change(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <div
        className={styles.guide}
        aria-hidden="true"
        style={{ width: radius * 2, height: radius * 2 }}
      />
      <div inert={!expanded} aria-hidden={!expanded}>
        {entries.map((item, index) => {
          const angle =
            ((startAngle +
              index *
                (sweepAngle /
                  (Math.abs(sweepAngle) >= 360
                    ? entries.length
                    : Math.max(1, entries.length - 1)))) *
              Math.PI) /
            180;
          return (
            <button
              key={item.id ?? index}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              type="button"
              className={styles.item}
              style={{
                "--radial-x": `${Math.cos(angle) * radius}px`,
                "--radial-y": `${Math.sin(angle) * radius}px`,
                transitionDelay: expanded ? `${index * 35}ms` : "0ms",
              }}
              data-open={expanded}
              onClick={() => {
                onSelect?.(item, index);
                change(false);
                triggerRef.current?.focus();
              }}
              onKeyDown={(event) => {
                const direction = ["ArrowRight", "ArrowDown"].includes(
                  event.key,
                )
                  ? 1
                  : ["ArrowLeft", "ArrowUp"].includes(event.key)
                    ? -1
                    : 0;
                if (direction) {
                  event.preventDefault();
                  itemRefs.current[
                    (index + direction + entries.length) % entries.length
                  ]?.focus();
                }
              }}
            >
              <span className={styles.icon} aria-hidden="true">
                {item.icon ?? item.label?.slice(0, 1)}
              </span>
              <span className={styles.label}>{item.label}</span>
            </button>
          );
        })}
      </div>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-label={label}
        aria-expanded={expanded}
        onClick={() => change(!expanded)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            change(true);
            requestAnimationFrame(() => itemRefs.current[0]?.focus());
          }
        }}
      >
        {triggerIcon ?? (
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M12 4v16M4 12h16" />
          </svg>
        )}
      </button>
    </div>
  );
}