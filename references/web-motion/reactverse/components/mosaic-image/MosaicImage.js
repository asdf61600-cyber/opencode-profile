"use client";
import { useState } from "react";
import styles from "./MosaicImage.module.css";
export default function MosaicImage({
  src = "",
  alt = "",
  columns = 4,
  rows = 3,
  gap = 4,
  spread = 18,
  active,
  defaultActive = false,
  onActiveChange,
  duration = 700,
  aspectRatio = "4 / 3",
  label = "Expand image tiles",
  className = "",
  style,
}) {
  const [selected, setSelected] = useState(defaultActive),
    [hover, setHover] = useState(false);
  const expanded = active ?? (selected || hover);
  const cols = Math.max(1, Math.min(10, Math.round(columns))),
    lines = Math.max(1, Math.min(10, Math.round(rows)));
  return (
    <div
      className={`${styles.root} ${className}`}
      data-active={expanded}
      style={{
        aspectRatio,
        "--gap": `${Math.max(0, gap)}px`,
        "--duration": `${Math.max(0, duration)}ms`,
        ...style,
      }}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
    >
      <div className={styles.image} role="img" aria-label={alt}>
        {Array.from({ length: cols * lines }, (_, i) => {
          const x = i % cols,
            y = Math.floor(i / cols);
          return (
            <div
              key={i}
              className={styles.tile}
              aria-hidden="true"
              style={{
                left: `${(100 * x) / cols}%`,
                top: `${(100 * y) / lines}%`,
                width: `${100 / cols}%`,
                height: `${100 / lines}%`,
                "--x": `${((x - (cols - 1) / 2) * spread).toFixed(3)}px`,
                "--y": `${((y - (lines - 1) / 2) * spread).toFixed(3)}px`,
                "--turn": `${((i % 3) - 1) * 5}deg`,
                transitionDelay: `${(x + y) * 18}ms`,
              }}
            >
              <div className={styles.crop}>
                <div
                  className={styles.photo}
                  style={{
                    backgroundImage: `url(${JSON.stringify(src)})`,
                    left: `${((-100 * x) / cols).toFixed(4)}cqw`,
                    top: `${((-100 * y) / lines).toFixed(4)}cqh`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        className={styles.trigger}
        aria-label={label}
        aria-pressed={active ?? selected}
        onClick={() => {
          const next = !(active ?? selected);
          if (active === undefined) setSelected(next);
          onActiveChange?.(next);
        }}
      />
    </div>
  );
}