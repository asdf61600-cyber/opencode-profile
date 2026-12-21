"use client";
/* Plain images keep this component portable outside Next.js. */
/* eslint-disable @next/next/no-img-element */
import styles from "./ParallaxScene.module.css";
export default function ParallaxScene({
  layers = [],
  label = "",
  strength = 24,
  background = "#d1c5b5",
  aspectRatio = "4 / 3",
  radius = 20,
  children,
  className = "",
  style,
}) {
  const move = (e) => {
    if (e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--x",
      `${((e.clientX - r.left) / r.width - 0.5) * strength}px`,
    );
    e.currentTarget.style.setProperty(
      "--y",
      `${((e.clientY - r.top) / r.height - 0.5) * strength}px`,
    );
  };
  const reset = (e) => {
    e.currentTarget.style.removeProperty("--x");
    e.currentTarget.style.removeProperty("--y");
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{ background, aspectRatio, borderRadius: radius, ...style }}
    >
      <div
        className={styles.art}
        role={label ? "img" : undefined}
        aria-label={label || undefined}
        aria-hidden={!label}
      >
        {layers.map((layer, i) => (
          <img
            key={layer.id ?? i}
            className={styles.layer}
            src={layer.src}
            alt=""
            loading="lazy"
            decoding="async"
            style={{
              "--depth": layer.depth ?? 1,
              objectFit: layer.fit ?? "contain",
            }}
          />
        ))}
      </div>
      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}