"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./PixelReveal.module.css";
export default function PixelReveal({
  src = "",
  alt = "",
  columns = 12,
  rows = 9,
  duration = 650,
  stagger = 25,
  coverColor = "#211a2b",
  trigger = "view",
  aspectRatio = 1.3,
  borderRadius = 12,
  className = "",
  style,
}) {
  const rootRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const cols = Math.max(1, Math.min(30, Math.round(columns))),
    rowCount = Math.max(1, Math.min(30, Math.round(rows)));
  useEffect(() => {
    if (trigger !== "view") return;
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [trigger]);
  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className}`}
      style={{
        aspectRatio,
        borderRadius,
        backgroundImage: src ? `url(${JSON.stringify(src)})` : undefined,
        "--pixel-duration": `${Math.max(0, duration)}ms`,
        ...style,
      }}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      tabIndex={trigger === "hover" ? 0 : undefined}
      data-revealed={revealed}
      onPointerEnter={() => {
        if (trigger === "hover") setRevealed(true);
      }}
      onPointerLeave={() => {
        if (
          trigger === "hover" &&
          !rootRef.current?.contains(document.activeElement)
        )
          setRevealed(false);
      }}
      onFocus={() => setRevealed(true)}
      onBlur={() => {
        if (trigger === "hover") setRevealed(false);
      }}
    >
      <div
        className={styles.pixels}
        aria-hidden="true"
        style={{
          gridTemplateColumns: `repeat(${cols},1fr)`,
          gridTemplateRows: `repeat(${rowCount},1fr)`,
        }}
      >
        {Array.from({ length: cols * rowCount }, (_, i) => (
          <span
            key={i}
            style={{
              background: coverColor,
              transitionDelay: revealed
                ? `${((i % cols) + Math.floor(i / cols)) * Math.max(0, stagger)}ms`
                : "0ms",
            }}
          />
        ))}
      </div>
    </div>
  );
}