"use client";
import styles from "./FoilCard.module.css";
export default function FoilCard({
  children,
  eyebrow,
  footer,
  color = "#c2b6e5",
  background = "#222027",
  radius = 22,
  strength = 12,
  className = "",
  style,
}) {
  const move = (event) => {
    const el = event.currentTarget,
      rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width,
      y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--x", `${x * 100}%`);
    el.style.setProperty("--y", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * strength}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * strength}deg`);
  };
  const reset = (event) => {
    ["--x", "--y", "--rx", "--ry"].forEach((key) =>
      event.currentTarget.style.removeProperty(key),
    );
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{ "--color": color, background, borderRadius: radius, ...style }}
    >
      <div className={styles.foil} aria-hidden="true" />
      <div className={styles.content}>
        {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
        <div>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
}