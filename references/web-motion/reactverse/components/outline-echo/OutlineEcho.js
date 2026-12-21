"use client";
import { useState } from "react";
import styles from "./OutlineEcho.module.css";
export default function OutlineEcho({
  text = "",
  color = "#e8d9f4",
  outlineColor = "#9d76b5",
  layers = 5,
  distance = 7,
  active,
  className = "",
  style,
}) {
  const [hover, setHover] = useState(false);
  const expanded = active ?? hover;
  const count = Math.min(10, Math.max(1, Math.round(layers)));
  return (
    <span
      className={`${styles.root} ${className}`}
      tabIndex={0}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      data-active={expanded}
      style={{
        color,
        "--outline": outlineColor,
        "--distance": `${distance}px`,
        ...style,
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={styles.echo}
          style={{
            "--layer": count - i,
            opacity: Number(
              (1 - ((count - i) / (count + 1)) * 0.65).toFixed(4),
            ),
          }}
        >
          {text}
        </span>
      ))}
      <span className={styles.face}>{text}</span>
    </span>
  );
}