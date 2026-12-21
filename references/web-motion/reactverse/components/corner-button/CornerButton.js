"use client";
import styles from "./CornerButton.module.css";
export default function CornerButton({
  children,
  color = "#dcc7ab",
  background = "#242021",
  inkColor = "#f0e6d9",
  active = false,
  disabled = false,
  type = "button",
  onClick,
  className = "",
  style,
  ...buttonProps
}) {
  return (
    <button
      {...buttonProps}
      className={`${styles.root} ${className}`}
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-active={active}
      style={{
        "--accent": color,
        "--background": background,
        "--ink": inkColor,
        ...style,
      }}
    >
      <span className={styles.wash} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
      <span className={styles.corner} aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none">
          <path
            d="M5 15 15 5M5 5h10v10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}