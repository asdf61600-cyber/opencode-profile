"use client";
import { useState } from "react";
import styles from "./SegmentedControl.module.css";
export default function SegmentedControl({
  items = [],
  value,
  defaultValue,
  onValueChange,
  label = "Choose an option",
  accentColor = "#e4d7ed",
  background = "#211b27",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue);
  const current =
    value ?? internal ?? items.find((item) => !item.disabled)?.value;
  const index = items.findIndex((item) => item.value === current);
  function select(item) {
    if (item.disabled) return;
    if (value === undefined) setInternal(item.value);
    onValueChange?.(item.value);
  }
  function keydown(event, i) {
    const enabled = items
      .map((item, index) => (!item.disabled ? index : -1))
      .filter((index) => index !== -1);
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = enabled[(enabled.indexOf(i) + 1) % enabled.length];
    if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next =
        enabled[(enabled.indexOf(i) - 1 + enabled.length) % enabled.length];
    if (event.key === "Home") next = enabled[0];
    if (event.key === "End") next = enabled.at(-1);
    if (next === undefined) return;
    event.preventDefault();
    select(items[next]);
    event.currentTarget.parentElement.querySelectorAll("button")[next]?.focus();
  }
  if (!items.length) return null;
  return (
    <div
      className={`${styles.root} ${className}`}
      role="radiogroup"
      aria-label={label}
      style={{
        "--accent": accentColor,
        "--background": background,
        "--count": items.length,
        ...style,
      }}
    >
      {index >= 0 && (
        <span
          className={styles.indicator}
          aria-hidden="true"
          style={{ transform: `translateX(${index * 100}%)` }}
        />
      )}
      {items.map((item, i) => (
        <button
          type="button"
          key={item.value}
          role="radio"
          aria-checked={current === item.value}
          disabled={item.disabled}
          tabIndex={
            i ===
            (index >= 0 && !items[index].disabled
              ? index
              : items.findIndex((item) => !item.disabled))
              ? 0
              : -1
          }
          onClick={() => select(item)}
          onKeyDown={(e) => keydown(e, i)}
        >
          {item.icon && <span aria-hidden="true">{item.icon}</span>}
          {item.label}
        </button>
      ))}
    </div>
  );
}