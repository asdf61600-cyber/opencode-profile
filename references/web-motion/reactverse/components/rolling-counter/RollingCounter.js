"use client";
import { useEffect, useState } from "react";
import styles from "./RollingCounter.module.css";
export default function RollingCounter({
  value = 0,
  decimals = 0,
  separator = ",",
  decimalSeparator = ".",
  prefix = "",
  suffix = "",
  duration = 900,
  className = "",
  style,
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const safe = Number.isFinite(value) ? value : 0;
  const [whole, fraction] = Math.abs(safe)
    .toFixed(Math.max(0, Math.min(6, Math.floor(decimals))))
    .split(".");
  const formatted =
    (safe < 0 ? "−" : "") +
    whole.replace(/\B(?=(\d{3})+(?!\d))/g, () => separator) +
    (fraction ? decimalSeparator + fraction : "");
  return (
    <span
      className={`${styles.root} ${className}`}
      style={{ "--counter-duration": `${Math.max(0, duration)}ms`, ...style }}
    >
      <span className={styles.accessible}>
        {prefix}
        {formatted}
        {suffix}
      </span>
      <span className={styles.visual} aria-hidden="true">
        {prefix && <span>{prefix}</span>}
        {Array.from(formatted).map((char, index) =>
          /\d/.test(char) ? (
            <span
              key={`digit-${formatted.length - index}`}
              className={styles.window}
            >
              <span
                className={styles.reel}
                style={{
                  transform: `translateY(-${mounted ? Number(char) : 0}em)`,
                }}
              >
                {Array.from({ length: 10 }, (_, n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={`separator-${formatted.length - index}`}>{char}</span>
          ),
        )}
        {suffix && <span>{suffix}</span>}
      </span>
    </span>
  );
}