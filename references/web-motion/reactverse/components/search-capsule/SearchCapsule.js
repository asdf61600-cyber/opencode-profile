"use client";
import { useRef, useState } from "react";
import styles from "./SearchCapsule.module.css";
export default function SearchCapsule({
  value,
  defaultValue = "",
  onValueChange,
  onSearch,
  placeholder = "Search",
  label = "Search",
  clearLabel = "Clear search",
  submitLabel = "Submit search",
  color = "#b5bfcd",
  disabled = false,
  name = "q",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue),
    input = useRef(null);
  const query = value ?? internal;
  const change = (next) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };
  return (
    <form
      role="search"
      aria-label={label}
      className={`${styles.root} ${className}`}
      data-filled={query.length > 0}
      style={{ "--color": color, ...style }}
      onSubmit={(event) => {
        event.preventDefault();
        if (!disabled) onSearch?.(query);
      }}
    >
      <button
        className={styles.submit}
        type="submit"
        aria-label={submitLabel}
        disabled={disabled}
      >
        <svg
          viewBox="0 0 20 20"
          width="18"
          height="18"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="8.5"
            cy="8.5"
            r="5.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      <input
        ref={input}
        aria-label={label}
        name={name}
        value={query}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => change(e.target.value)}
        type="search"
        autoComplete="off"
      />
      {query && (
        <button
          className={styles.clear}
          type="button"
          aria-label={clearLabel}
          disabled={disabled}
          onClick={() => {
            change("");
            input.current?.focus();
          }}
        >
          ×
        </button>
      )}
      <span className={styles.light} aria-hidden="true" />
    </form>
  );
}