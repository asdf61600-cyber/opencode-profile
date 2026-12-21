"use client";
import { useState } from "react";
import styles from "./DisperseText.module.css";
export default function DisperseText({
  text = "",
  distance = 25,
  rotation = 18,
  duration = 650,
  color = "inherit",
  active,
  className = "",
  style,
}) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const expanded = active ?? (hover || focus);
  return (
    <span
      className={`${styles.root} ${className}`}
      data-active={expanded}
      tabIndex={0}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={{ color, "--duration": `${Math.max(0, duration)}ms`, ...style }}
    >
      <span className={styles.accessible}>{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((letter, i) => (
          <span
            key={i}
            className={styles.letter}
            style={{
              "--x": `${Number((Math.sin(i * 2.4) * distance).toFixed(3))}px`,
              "--y": `${Number((Math.cos(i * 1.8) * distance).toFixed(3))}px`,
              "--r": `${Number((Math.sin(i * 3.1 + 0.5) * rotation).toFixed(3))}deg`,
            }}
          >
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
      </span>
    </span>
  );
}