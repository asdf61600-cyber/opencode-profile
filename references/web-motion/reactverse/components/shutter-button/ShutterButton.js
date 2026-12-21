"use client";
import styles from "./ShutterButton.module.css";
export default function ShutterButton({
  children,
  color = "#d9bda5",
  background = "#27211d",
  textColor = "#f3e7dc",
  activeTextColor = "#26201b",
  shutters = 6,
  disabled = false,
  onClick,
  type = "button",
  className = "",
  style,
  ...rest
}) {
  const n = Math.max(2, Math.min(12, Math.round(shutters)));
  return (
    <button
      {...rest}
      className={`${styles.root} ${className}`}
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        "--color": color,
        "--background": background,
        "--text": textColor,
        "--active-text": activeTextColor,
        ...style,
      }}
    >
      <span className={styles.shutters} aria-hidden="true">
        {Array.from({ length: n }, (_, i) => (
          <i key={i} style={{ transitionDelay: `${i * 25}ms` }} />
        ))}
      </span>
      <span className={styles.label}>{children}</span>
      <svg
        className={styles.arrow}
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </button>
  );
}