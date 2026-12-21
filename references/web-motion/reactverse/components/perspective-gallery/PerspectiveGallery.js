"use client";
import { useState } from "react";
import styles from "./PerspectiveGallery.module.css";
export default function PerspectiveGallery({
  items = [],
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  tilt = 48,
  gap = 18,
  height = 330,
  label = "Image gallery",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultIndex);
  const selected = Math.max(
    0,
    Math.min(items.length - 1, activeIndex ?? internal),
  );
  function select(index) {
    if (activeIndex === undefined) setInternal(index);
    onIndexChange?.(index);
  }
  function keydown(event, index) {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % items.length;
    if (event.key === "ArrowLeft")
      next = (index - 1 + items.length) % items.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = items.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    const button = event.currentTarget.parentElement.children[next];
    button?.focus({ preventScroll: true });
    button?.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: "instant",
    });
  }
  if (!items.length) return null;
  return (
    <div
      className={`${styles.root} ${className}`}
      role="group"
      aria-label={label}
      style={{
        "--tilt": `${tilt}deg`,
        "--gap": `${gap}px`,
        "--height": typeof height === "number" ? `${height}px` : height,
        ...style,
      }}
    >
      {items.map((item, i) => (
        <button
          type="button"
          key={item.id ?? i}
          className={styles.card}
          data-active={selected === i}
          aria-pressed={selected === i}
          aria-label={item.title || item.alt || `${i + 1}`}
          onClick={() => select(i)}
          onKeyDown={(e) => keydown(e, i)}
          style={{ "--direction": i < selected ? 1 : -1 }}
        >
          <span
            role="img"
            aria-label={item.alt || ""}
            className={styles.image}
            style={{ backgroundImage: `url(${JSON.stringify(item.image)})` }}
          />
          <span className={styles.caption}>{item.title}</span>
        </button>
      ))}
    </div>
  );
}