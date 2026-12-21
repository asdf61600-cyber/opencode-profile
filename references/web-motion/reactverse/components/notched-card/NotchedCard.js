"use client";
import styles from "./NotchedCard.module.css";
export default function NotchedCard({
  children,
  eyebrow,
  footer,
  accent = "#dbad81",
  background = "#24201d",
  color = "#f1e5d6",
  notch = 25,
  className = "",
  style,
}) {
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        "--accent": accent,
        "--surface": background,
        "--notch": `${Math.max(0, Math.min(60, notch))}px`,
        color,
        ...style,
      }}
    >
      <div className={styles.surface} aria-hidden="true" />
      <i className={styles.cut} aria-hidden="true" />
      <div className={styles.content}>
        {eyebrow && (
          <div className={styles.eyebrow}>
            <span />
            {eyebrow}
          </div>
        )}
        <div className={styles.body}>{children}</div>
        {footer && (
          <div className={styles.footer}>
            {footer}
            <span aria-hidden="true">↗</span>
          </div>
        )}
      </div>
    </div>
  );
}