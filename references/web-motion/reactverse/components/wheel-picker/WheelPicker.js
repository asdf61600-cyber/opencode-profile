"use client";
import { useRef, useState } from "react";
import styles from "./WheelPicker.module.css";
export default function WheelPicker({
  items = [],
  value,
  defaultValue,
  onValueChange,
  label = "Choose an option",
  itemHeight = 48,
  accentColor = "#dec8eb",
  background = "#1c1821",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue);
  const [offset, setOffset] = useState(0);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const current =
    value ?? internal ?? items.find((item) => !item.disabled)?.value;
  const index = Math.max(
    0,
    items.findIndex((item) => item.value === current),
  );
  const enabled = items
    .map((item, i) => (item.disabled ? -1 : i))
    .filter((i) => i >= 0);
  const height = Math.max(30, itemHeight);
  function select(i) {
    if (!items[i] || items[i].disabled) return;
    if (value === undefined) setInternal(items[i].value);
    onValueChange?.(items[i].value);
  }
  function move(step) {
    if (!enabled.length) return;
    const position = enabled.indexOf(index);
    const next =
      enabled[Math.max(0, Math.min(enabled.length - 1, position + step))];
    select(next);
    return next;
  }
  function keydown(e) {
    let next;
    if (e.key === "ArrowDown") next = move(1);
    else if (e.key === "ArrowUp") next = move(-1);
    else if (e.key === "Home") {
      next = enabled[0];
      select(next);
    } else if (e.key === "End") {
      next = enabled.at(-1);
      select(next);
    } else return;
    e.preventDefault();
    e.currentTarget.parentElement.children[next]?.focus({
      preventScroll: true,
    });
  }
  if (!items.length) return null;
  return (
    <div
      className={`${styles.root} ${className}`}
      data-dragging={offset !== 0}
      role="group"
      aria-label={label}
      style={{
        "--row": `${height}px`,
        "--accent": accentColor,
        "--background": background,
        ...style,
      }}
    >
      <div
        className={styles.viewport}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          suppressClick.current = false;
          drag.current = { y: e.clientY, index, dragging: false };
        }}
        onPointerMove={(e) => {
          if (e.buttons !== 1) {
            drag.current = null;
            setOffset(0);
            return;
          }
          if (drag.current && Math.abs(e.clientY - drag.current.y) > 8) {
            drag.current.dragging = true;
            setOffset(
              Math.max(
                -(items.length - 1 - index) * height,
                Math.min(index * height, e.clientY - drag.current.y),
              ),
            );
            e.currentTarget.setPointerCapture(e.pointerId);
          }
        }}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            suppressClick.current = false;
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onPointerUp={(e) => {
          const start = drag.current;
          drag.current = null;
          setOffset(0);
          if (!start || !start.dragging) return;
          suppressClick.current = true;
          const delta = Math.round((start.y - e.clientY) / height);
          if (delta) {
            const target = Math.max(
              0,
              Math.min(items.length - 1, start.index + delta),
            );
            const nearest = enabled.reduce(
              (best, i) =>
                Math.abs(i - target) < Math.abs(best - target) ? i : best,
              enabled[0],
            );
            select(nearest);
          }
        }}
        onPointerCancel={() => {
          drag.current = null;
          suppressClick.current = false;
          setOffset(0);
        }}
        onLostPointerCapture={() => {
          drag.current = null;
          setOffset(0);
        }}
      >
        <span className={styles.selection} aria-hidden="true" />
        <div
          className={styles.track}
          style={{ transform: `translateY(${-index * height + offset}px)` }}
        >
          {items.map((item, i) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={i === index}
              disabled={item.disabled}
              tabIndex={i === index ? 0 : -1}
              onKeyDown={keydown}
              onClick={() => select(i)}
              className={styles.option}
              style={{
                transform: `rotateX(${Math.max(-55, Math.min(55, (i - index) * 22))}deg)`,
                opacity: Number(
                  Math.max(0.15, 1 - Math.abs(i - index) * 0.3).toFixed(3),
                ),
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label={`${label}: previous`}
          disabled={enabled.indexOf(index) <= 0}
          onClick={() => move(-1)}
        >
          ↑
        </button>
        <button
          type="button"
          aria-label={`${label}: next`}
          disabled={
            !enabled.length || enabled.indexOf(index) >= enabled.length - 1
          }
          onClick={() => move(1)}
        >
          ↓
        </button>
      </div>
    </div>
  );
}