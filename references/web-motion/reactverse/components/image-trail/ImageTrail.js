"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ImageTrail.module.css";
const EMPTY = [];
export default function ImageTrail({
  images = EMPTY,
  children,
  imageWidth = 140,
  imageHeight = 180,
  threshold = 65,
  lifetime = 1200,
  maxImages = 7,
  rotation = 14,
  autoPlay = false,
  minHeight = 380,
  className = "",
  style,
}) {
  const rootRef = useRef(null),
    sequence = useRef(0),
    last = useRef(null);
  const [trail, setTrail] = useState([]);
  const sources = Array.isArray(images) ? images : EMPTY;
  const spawn = useCallback(
    (x, y) => {
      if (!sources.length) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const id = sequence.current++;
      setTrail((previous) =>
        [
          ...(reduced ? [] : previous),
          {
            id,
            src: sources[id % sources.length],
            x,
            y,
            angle: reduced ? 0 : Math.sin(id * 2.4) * rotation,
          },
        ].slice(-Math.max(1, Math.min(20, maxImages))),
      );
    },
    [sources, rotation, maxImages],
  );
  useEffect(() => {
    if (!autoPlay || !sources.length) return;
    const interval = setInterval(() => {
      const root = rootRef.current;
      if (
        !root ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const r = root.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const t = performance.now() * 0.001;
      spawn(
        r.width * (0.5 + Math.sin(t) * 0.26),
        r.height * (0.5 + Math.cos(t * 1.4) * 0.2),
      );
    }, 300);
    return () => clearInterval(interval);
  }, [autoPlay, sources.length, spawn]);
  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className}`}
      style={{ minHeight, ...style }}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const rect = event.currentTarget.getBoundingClientRect(),
          x = event.clientX - rect.left,
          y = event.clientY - rect.top;
        if (
          !last.current ||
          Math.hypot(x - last.current.x, y - last.current.y) >=
            Math.max(10, threshold)
        ) {
          last.current = { x, y };
          spawn(x, y);
        }
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "touch") {
          const r = event.currentTarget.getBoundingClientRect();
          spawn(event.clientX - r.left, event.clientY - r.top);
        }
      }}
      onPointerLeave={() => {
        last.current = null;
      }}
    >
      {children != null && <div className={styles.content}>{children}</div>}
      <div className={styles.trail} aria-hidden="true">
        {trail.map((item) => (
          <span
            key={item.id}
            className={styles.image}
            style={{
              left: item.x,
              top: item.y,
              width: imageWidth,
              height: imageHeight,
              backgroundImage: `url(${JSON.stringify(item.src)})`,
              "--trail-angle": `${item.angle}deg`,
              animationDuration: `${Math.max(100, lifetime)}ms`,
            }}
            onAnimationEnd={() =>
              setTrail((previous) =>
                previous.filter((image) => image.id !== item.id),
              )
            }
          />
        ))}
      </div>
    </div>
  );
}