"use client";
import { useId, useState } from "react";
import styles from "./PasswordInput.module.css";
export default function PasswordInput({
  value,
  defaultValue = "",
  onValueChange,
  label = "Password",
  placeholder = "",
  showLabel = "Show password",
  hideLabel = "Hide password",
  strength,
  strengthLabel,
  color = "#baafce",
  disabled = false,
  required = false,
  name,
  autoComplete = "current-password",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue),
    [visible, setVisible] = useState(false),
    id = useId();
  const current = value ?? internal;
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{ "--color": color, ...style }}
    >
      <label htmlFor={id}>{label}</label>
      <div className={styles.field}>
        <svg
          viewBox="0 0 20 20"
          width="17"
          height="17"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="8"
            width="12"
            height="9"
            rx="2"
            stroke="currentColor"
          />
          <path d="M6.5 8V5a3.5 3.5 0 0 1 7 0v3" stroke="currentColor" />
        </svg>
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={current}
          name={name}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          aria-describedby={strengthLabel ? `${id}-strength` : undefined}
          onChange={(e) => {
            if (value === undefined) setInternal(e.target.value);
            onValueChange?.(e.target.value);
          }}
        />
        <button
          type="button"
          disabled={disabled}
          aria-label={visible ? hideLabel : showLabel}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        >
          <svg
            viewBox="0 0 20 20"
            width="19"
            height="19"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z"
              stroke="currentColor"
            />
            <circle cx="10" cy="10" r="2" stroke="currentColor" />
            {!visible && <path d="m3 3 14 14" stroke="currentColor" />}
          </svg>
        </button>
      </div>
      {strength != null && (
        <div className={styles.strength} aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <i
              key={i}
              data-active={i < Math.max(0, Math.min(4, Math.round(strength)))}
            />
          ))}
        </div>
      )}
      {strengthLabel && (
        <div id={`${id}-strength`} className={styles.hint}>
          {strengthLabel}
        </div>
      )}
    </div>
  );
}