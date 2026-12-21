"use client";
import styles from "./ReflectionText.module.css";
export default function ReflectionText({
  text = "",
  color = "#d9d2df",
  reflectionOpacity = 0.3,
  distance = 8,
  className = "",
  style,
}) {
  return (
    <span
      className={`${styles.root} ${className}`}
      style={{
        color,
        "--opacity": Math.max(0, Math.min(1, reflectionOpacity)),
        "--distance": `${Math.max(0, distance)}px`,
        ...style,
      }}
    >
      <span>{text}</span>
      <span className={styles.reflection} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}