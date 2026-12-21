"use client";
import styles from "./MorphButton.module.css";
export default function MorphButton({
  children,
  status = "idle",
  loadingLabel = "Loading",
  successLabel = "Completed",
  color = "#b8c1d4",
  textColor = "#252b37",
  width = 190,
  disabled = false,
  onClick,
  type = "button",
  className = "",
  style,
  ...rest
}) {
  const busy = status === "loading",
    done = status === "success";
  return (
    <button
      {...rest}
      type={type}
      className={`${styles.root} ${className}`}
      data-status={status}
      disabled={disabled || busy}
      aria-busy={busy}
      aria-label={
        busy ? loadingLabel : done ? successLabel : rest["aria-label"]
      }
      onClick={onClick}
      style={{
        "--color": color,
        "--text": textColor,
        "--width": `${Math.max(52, width)}px`,
        ...style,
      }}
    >
      <span className={styles.label} aria-hidden={busy || done}>
        {children}
      </span>
      <span className={styles.icon} aria-hidden="true">
        {busy ? (
          <svg viewBox="0 0 24 24" className={styles.spinner}>
            <circle
              cx="12"
              cy="12"
              r="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeDasharray="34 18"
            />
          </svg>
        ) : done ? (
          <svg viewBox="0 0 24 24">
            <path
              d="m6 12 4 4 8-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </span>
    </button>
  );
}