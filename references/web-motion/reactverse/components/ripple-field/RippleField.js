"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./RippleField.module.css";
export default function RippleField({
  color = "#cbb5e7",
  background = "#19151e",
  duration = 1800,
  size = 360,
  spacing = 65,
  maxRipples = 8,
  autoPlay = false,
  children,
  minHeight = 360,
  className = "",
  style,
}) {
  const rootRef = useRef(null),
    sequence = useRef(0),
    last = useRef(null);
  const [ripples, setRipples] = useState([]);
  const add = (x, y) => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const id = sequence.current++;
    setRipples((old) =>
      [...(reduced ? [] : old), { id, x, y }].slice(
        -Math.max(1, Math.min(20, maxRipples)),
      ),
    );
  };
  useEffect(() => {
    if (!autoPlay) return;
    const root = rootRef.current;
    if (!root) return;
    const timer = setInterval(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = root.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const id = sequence.current++;
      setRipples((old) =>
        [
          ...old,
          {
            id,
            x: r.width * (0.5 + Math.sin(id * 2.2) * 0.23),
            y: r.height * (0.5 + Math.cos(id * 1.7) * 0.2),
          },
        ].slice(-Math.max(1, Math.min(20, maxRipples))),
      );
    }, 650);
    return () => clearInterval(timer);
  }, [autoPlay, maxRipples]);
  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className}`}
      style={{
        background,
        minHeight,
        "--ripple-color": color,
        "--ripple-size": `${size}px`,
        "--ripple-duration": `${Math.max(200, duration)}ms`,
        ...style,
      }}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const r = event.currentTarget.getBoundingClientRect(),
          x = event.clientX - r.left,
          y = event.clientY - r.top;
        if (
          !last.current ||
          Math.hypot(x - last.current.x, y - last.current.y) >=
            Math.max(20, spacing)
        ) {
          last.current = { x, y };
          add(x, y);
        }
      }}
      onPointerDown={(event) => {
        const r = event.currentTarget.getBoundingClientRect();
        add(event.clientX - r.left, event.clientY - r.top);
      }}
      onPointerLeave={() => {
        last.current = null;
      }}
    >
      <div className={styles.ripples} aria-hidden="true">
        {ripples.map((ripple) => (
          <span
            className={styles.ripple}
            key={ripple.id}
            style={{ left: ripple.x, top: ripple.y }}
            onAnimationEnd={() =>
              setRipples((old) => old.filter((r) => r.id !== ripple.id))
            }
          >
            <i />
            <i />
            <i />
          </span>
        ))}
      </div>
      {children != null && <div className={styles.content}>{children}</div>}
    </div>
  );
}