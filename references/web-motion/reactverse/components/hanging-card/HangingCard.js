"use client";
import { useEffect, useRef } from "react";
import styles from "./HangingCard.module.css";
export default function HangingCard({
  children,
  eyebrow,
  footer,
  color = "#c5b29d",
  background = "#e4dacb",
  strapColor = "#777b92",
  height = 420,
  width = 240,
  label = "Move card",
  disabled = false,
  className = "",
  style,
}) {
  const root = useRef(null),
    frame = useRef(null),
    motion = useRef({ angle: 0, velocity: 0, dragging: false, lastTime: 0 });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const paint = (angle) => {
    motion.current.angle = angle;
    root.current?.style.setProperty("--angle", `${angle}deg`);
  };
  const settle = () => {
    cancelAnimationFrame(frame.current);
    const m = motion.current;
    m.lastTime = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(0);
      return;
    }
    const tick = (time) => {
      const step = m.lastTime ? Math.min((time - m.lastTime) / 16.67, 2) : 1;
      m.lastTime = time;
      m.velocity = (m.velocity - m.angle * 0.035 * step) * Math.pow(0.9, step);
      paint(m.angle + m.velocity * step);
      if (Math.abs(m.angle) + Math.abs(m.velocity) > 0.04)
        frame.current = requestAnimationFrame(tick);
      else paint(0);
    };
    frame.current = requestAnimationFrame(tick);
  };
  const release = (event) => {
    if (!motion.current.dragging) return;
    motion.current.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
    settle();
  };
  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      style={{
        height,
        "--width": `${Math.max(120, width)}px`,
        "--color": color,
        "--background": background,
        "--strap": strapColor,
        ...style,
      }}
    >
      <div className={styles.hanger}>
        <div className={styles.strap} aria-hidden="true" />
        <div className={styles.card}>
          <button
            className={styles.handle}
            type="button"
            aria-label={label}
            disabled={disabled}
            onPointerDown={(event) => {
              if (event.button !== 0) return;
              cancelAnimationFrame(frame.current);
              motion.current.dragging = true;
              motion.current.velocity = 0;
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (!motion.current.dragging) return;
              const r = root.current.getBoundingClientRect();
              const angle = Math.max(
                -32,
                Math.min(
                  32,
                  (-Math.atan2(
                    event.clientX - (r.left + r.width / 2),
                    Math.max(70, event.clientY - r.top),
                  ) *
                    180) /
                    Math.PI,
                ),
              );
              motion.current.velocity = (angle - motion.current.angle) * 0.2;
              paint(angle);
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
            onKeyDown={(event) => {
              if (["ArrowLeft", "ArrowRight", "Home"].includes(event.key)) {
                event.preventDefault();
                paint(
                  event.key === "Home"
                    ? 0
                    : event.key === "ArrowLeft"
                      ? 22
                      : -22,
                );
                motion.current.velocity = 0;
                settle();
              }
            }}
          >
            <span aria-hidden="true" />
          </button>
          <div className={styles.content}>
            {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
            <div>{children}</div>
            {footer && <div className={styles.footer}>{footer}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}