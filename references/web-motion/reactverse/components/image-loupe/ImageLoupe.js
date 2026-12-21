"use client";
import { useState } from "react";
import styles from "./ImageLoupe.module.css";
export default function ImageLoupe({
  src = "",
  alt = "",
  zoom = 2,
  lensSize = 140,
  aspectRatio = "4 / 3",
  borderColor = "#e9ddd0",
  defaultPosition = { x: 50, y: 50 },
  alwaysVisible = false,
  label = "Move magnifier",
  className = "",
  style,
}) {
  const [position, setPosition] = useState(defaultPosition);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const scale = Math.max(1, zoom);
  const clamp = (v) => Math.max(0, Math.min(100, Number(v) || 0));
  const x = clamp(position.x),
    y = clamp(position.y);
  function move(event) {
    if (event.pointerType === "touch") return;
    const r = event.currentTarget.getBoundingClientRect();
    setPosition({
      x: clamp(((event.clientX - r.left) / Math.max(1, r.width)) * 100),
      y: clamp(((event.clientY - r.top) / Math.max(1, r.height)) * 100),
    });
  }
  function keyboard(event) {
    const directions = {
      ArrowLeft: [-5, 0],
      ArrowRight: [5, 0],
      ArrowUp: [0, -5],
      ArrowDown: [0, 5],
    };
    const d = directions[event.key];
    if (!d) return;
    event.preventDefault();
    setPosition({ x: clamp(x + d[0]), y: clamp(y + d[1]) });
  }
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        aspectRatio,
        "--lens": `${lensSize}px`,
        "--rim": borderColor,
        ...style,
      }}
      onPointerMove={move}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <span
        className={styles.image}
        role="img"
        aria-label={alt}
        style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
      />
      <button
        className={styles.surface}
        type="button"
        aria-label={label}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        onKeyDown={keyboard}
        onClick={(e) => {
          if (e.detail === 0) return;
          const r = e.currentTarget.getBoundingClientRect();
          setPosition({
            x: clamp(((e.clientX - r.left) / Math.max(1, r.width)) * 100),
            y: clamp(((e.clientY - r.top) / Math.max(1, r.height)) * 100),
          });
        }}
      />
      <div
        className={styles.lens}
        aria-hidden="true"
        data-visible={alwaysVisible || hover || focus}
        style={{ left: `${x}%`, top: `${y}%` }}
      >
        <div
          className={styles.enlarged}
          style={{
            backgroundImage: `url(${JSON.stringify(src)})`,
            width: `${scale * 100}cqw`,
            height: `${scale * 100}cqh`,
            left: `calc(50% - ${x * scale}cqw)`,
            top: `calc(50% - ${y * scale}cqh)`,
          }}
        />
      </div>
    </div>
  );
}