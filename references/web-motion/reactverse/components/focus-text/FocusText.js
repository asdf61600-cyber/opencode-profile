"use client";
import { useState } from "react";
import styles from "./FocusText.module.css";
export default function FocusText({
  text = "",
  defaultIndex = 0,
  activeIndex,
  onActiveChange,
  blur = 3,
  color = "#e8e0f1",
  accentColor = "#d0b8ec",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultIndex);
  const words = text.trim() ? text.trim().split(/\s+/) : [];
  const active = Math.max(
    0,
    Math.min(words.length - 1, activeIndex ?? internal),
  );
  const select = (index) => {
    if (activeIndex === undefined) setInternal(index);
    if (index !== active) onActiveChange?.(index);
  };
  return (
    <span
      className={`${styles.root} ${className}`}
      style={{
        color,
        "--focus-blur": `${Math.max(0, blur)}px`,
        "--focus-accent": accentColor,
        ...style,
      }}
      tabIndex={words.length ? 0 : undefined}
      onKeyDown={(event) => {
        const delta =
          event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (!delta || !words.length) return;
        event.preventDefault();
        select((active + delta + words.length) % words.length);
      }}
    >
      <span className={styles.accessible}>{text}</span>
      <span className={styles.words} aria-hidden="true">
        {words.map((word, index) => (
          <span
            key={index}
            className={styles.word}
            data-active={index === active}
            onPointerEnter={() => select(index)}
            onPointerDown={() => select(index)}
          >
            {word}
            <i />
            <i />
            <i />
            <i />
          </span>
        ))}
      </span>
    </span>
  );
}