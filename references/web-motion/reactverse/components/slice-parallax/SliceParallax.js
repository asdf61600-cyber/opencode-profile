"use client";
/* Plain images keep this component portable outside Next.js. */
/* eslint-disable @next/next/no-img-element */
import styles from "./SliceParallax.module.css";
export default function SliceParallax({
  src = "",
  alt = "",
  slices = 7,
  depth = 18,
  gap = 4,
  aspectRatio = "4 / 5",
  radius = 8,
  className = "",
  style,
}) {
  const count = Math.max(2, Math.min(16, Math.round(slices)));
  const move = (event) => {
    if (event.pointerType === "touch") return;
    const r = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--shift",
      `${((event.clientX - r.left) / r.width - 0.5) * depth}px`,
    );
    event.currentTarget.style.setProperty(
      "--tilt",
      `${((event.clientX - r.left) / r.width - 0.5) * 12}deg`,
    );
  };
  const reset = (event) => {
    event.currentTarget.style.removeProperty("--shift");
    event.currentTarget.style.removeProperty("--tilt");
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      role="img"
      aria-label={alt || undefined}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{
        aspectRatio,
        "--gap": `${Math.max(0, gap)}px`,
        "--radius": `${radius}px`,
        ...style,
      }}
    >
      {src &&
        Array.from({ length: count }, (_, i) => (
          <div
            className={styles.slice}
            key={i}
            aria-hidden="true"
            style={{
              "--offset": (i - (count - 1) / 2) / (count - 1),
            }}
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ width: `${count * 100}%`, left: `${-i * 100}%` }}
            />
          </div>
        ))}
    </div>
  );
}