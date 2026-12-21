"use client";
import { useState } from "react";
import styles from "./ImageCube.module.css";
export default function ImageCube({
  items = [],
  defaultIndex = 0,
  onIndexChange,
  size = 260,
  duration = 800,
  label = "Image cube",
  previousLabel = "Previous image",
  nextLabel = "Next image",
  className = "",
  style,
}) {
  const count = Math.min(items.length, 4);
  const [step, setStep] = useState(() =>
    Math.max(0, Math.min(count - 1, Math.trunc(defaultIndex))),
  );
  const faces = items.slice(0, 4);
  const side = ((step % 4) + 4) % 4;
  const index = count ? side % count : 0;
  function move(direction) {
    const jump =
      count === 3 &&
      ((direction === 1 && side === 2) || (direction === -1 && side === 0))
        ? 2
        : 1;
    const next = step + direction * jump;
    setStep(next);
    onIndexChange?.((((next % 4) + 4) % 4) % count);
  }
  if (!count) return null;
  return (
    <section
      className={`${styles.root} ${className}`}
      aria-label={label}
      style={{ "--size": `${size}px`, "--duration": `${duration}ms`, ...style }}
    >
      <div className={styles.viewport}>
        <div
          className={styles.cube}
          style={{
            transform: `rotateX(-12deg) rotateY(${-step * 90 - 22}deg)`,
          }}
        >
          {Array.from({ length: 4 }, (_, i) => {
            const item = faces[i % count];
            const rotation = i;
            return (
              <div
                className={styles.face}
                key={i}
                style={{
                  transform: `rotateY(${rotation * 90}deg) translateZ(calc(var(--cube-size) / 2))`,
                }}
                aria-hidden={i !== side}
              >
                <div
                  className={styles.image}
                  role="img"
                  aria-label={item.alt || item.title || ""}
                  style={{
                    backgroundImage: `url(${JSON.stringify(item.image)})`,
                  }}
                />
                {item.title && <span>{item.title}</span>}
              </div>
            );
          })}
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={count < 2}
          aria-label={previousLabel}
        >
          ←
        </button>
        <span aria-live="polite">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={count < 2}
          aria-label={nextLabel}
        >
          →
        </button>
      </div>
    </section>
  );
}