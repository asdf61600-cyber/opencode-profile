"use client";
import styles from "./KeycapButton.module.css";
export default function KeycapButton({
  children,
  hint,
  color = "#ddd6ca",
  baseColor = "#867c73",
  inkColor = "#37312e",
  depth = 7,
  pressed = false,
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
      data-pressed={pressed}
      style={{
        "--cap": color,
        "--base": baseColor,
        "--ink": inkColor,
        "--depth": `${Math.max(0, depth)}px`,
        ...style,
      }}
    >
      <span className={styles.cap}>
        <span>{children}</span>
        {hint && <span className={styles.hint}>{hint}</span>}
      </span>
    </button>
  );
}