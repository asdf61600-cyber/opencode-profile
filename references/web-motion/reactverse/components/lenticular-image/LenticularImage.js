"use client";
import { useState } from "react";
import styles from "./LenticularImage.module.css";
export default function LenticularImage({
  front = "",
  back = "",
  frontAlt = "",
  backAlt = "",
  value,
  defaultValue = 0,
  onChange,
  strips = 24,
  aspectRatio = 1.25,
  borderRadius = 12,
  interactive = true,
  label = "Viewing angle",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue);
  const amount = Math.max(0, Math.min(100, value ?? internal));
  const count = Math.max(4, Math.min(60, Math.round(strips)));
  function change(next) {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  }
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{ aspectRatio, borderRadius, ...style }}
      onPointerMove={(event) => {
        if (!interactive || event.pointerType === "touch") return;
        const r = event.currentTarget.getBoundingClientRect();
        change(
          Math.round(
            Math.max(0, Math.min(1, (event.clientX - r.left) / r.width)) * 100,
          ),
        );
      }}
    >
      <div
        className={styles.image}
        aria-hidden="true"
        style={{ gridTemplateColumns: `repeat(${count},minmax(0,1fr))` }}
      >
        {Array.from({ length: count }, (_, i) => {
          const blend = Math.max(
            0,
            Math.min(1, (amount / 100 - (i / count) * 0.3) / 0.7),
          );
          return (
            <span className={styles.strip} key={i}>
              <span
                className={styles.face}
                style={{
                  width: `${count * 100}%`,
                  left: `${-i * 100}%`,
                  backgroundImage: front
                    ? `url(${JSON.stringify(front)})`
                    : undefined,
                }}
              />
              <span
                className={styles.face}
                style={{
                  width: `${count * 100}%`,
                  left: `${-i * 100}%`,
                  backgroundImage: back
                    ? `url(${JSON.stringify(back)})`
                    : undefined,
                  opacity: Number(blend.toFixed(4)),
                }}
              />
              <span
                className={styles.ridge}
                style={{
                  opacity: Number(
                    (0.12 + Math.sin(blend * Math.PI) * 0.22).toFixed(4),
                  ),
                }}
              />
            </span>
          );
        })}
      </div>
      {interactive ? (
        <input
          className={styles.input}
          type="range"
          min="0"
          max="100"
          step="1"
          value={amount}
          onChange={(event) => change(Number(event.target.value))}
          aria-label={label}
          aria-valuetext={`${amount}%, ${amount < 50 ? frontAlt : backAlt}`}
        />
      ) : (
        <span className={styles.accessible}>
          {amount < 50 ? frontAlt : backAlt}
        </span>
      )}
      <span
        className={styles.marker}
        style={{ left: `${12 + amount * 0.76}%` }}
        aria-hidden="true"
      />
    </div>
  );
}