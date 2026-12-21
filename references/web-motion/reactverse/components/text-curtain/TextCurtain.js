"use client";
import styles from "./TextCurtain.module.css";
export default function TextCurtain({
  text = "",
  revealed = true,
  duration = 850,
  stagger = 130,
  color = "currentColor",
  className = "",
  style,
}) {
  return (
    <span
      className={`${styles.root} ${className}`}
      data-revealed={revealed}
      style={{ color, "--duration": `${Math.max(0, duration)}ms`, ...style }}
    >
      <span className={styles.accessible}>{text}</span>
      {text.split("\n").map((line, i) => (
        <span key={i} className={styles.line} aria-hidden="true">
          <span
            className={styles.words}
            style={{ "--delay": `${i * Math.max(0, stagger)}ms` }}
          >
            {line || "\u00a0"}
          </span>
        </span>
      ))}
    </span>
  );
}