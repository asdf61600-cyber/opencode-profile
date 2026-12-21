"use client";
import { useRef, useState } from "react";
import styles from "./ImageHoverReveal.module.css";
const EMPTY = [];
export default function ImageHoverReveal({
  items = EMPTY,
  onSelect,
  imageWidth = 220,
  imageHeight = 260,
  rotation = -7,
  followPointer = true,
  accentColor = "#ddc9ed",
  className = "",
  style,
}) {
  const rootRef = useRef(null);
  const [active, setActive] = useState(null),
    [position, setPosition] = useState(null);
  const entries = Array.isArray(items) ? items : EMPTY;
  const place = (element, clientX, clientY) => {
    const root = rootRef.current;
    if (!root) return;
    const r = root.getBoundingClientRect(),
      row = element.getBoundingClientRect();
    const width = Math.min(imageWidth, r.width * 0.43),
      height = Math.min(imageHeight, r.height - 16);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const x =
      followPointer && !reduced && clientX != null
        ? clientX - r.left - width * 0.3
        : r.width - width - 20;
    const y =
      followPointer && !reduced && clientY != null
        ? clientY - r.top - height * 0.5
        : row.top - r.top + row.height * 0.5 - height * 0.5;
    setPosition({
      width,
      height: Math.max(1, height),
      left: Math.max(r.width * 0.45, Math.min(r.width - width - 8, x)),
      top: Math.max(8, Math.min(r.height - height - 8, y)),
    });
  };
  if (!entries.length) return null;
  const image = entries[active]?.image;
  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className}`}
      style={{ "--hover-accent": accentColor, ...style }}
      onPointerLeave={() => {
        if (!rootRef.current?.contains(document.activeElement)) setActive(null);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
      }}
    >
      {entries.map((item, index) => {
        const Tag = item.href ? "a" : "button";
        return (
          <Tag
            key={item.id ?? index}
            href={item.href || undefined}
            type={item.href ? undefined : "button"}
            className={styles.row}
            data-active={index === active}
            onPointerEnter={(event) => {
              setActive(index);
              place(event.currentTarget, event.clientX, event.clientY);
            }}
            onPointerMove={(event) => {
              if (followPointer)
                place(event.currentTarget, event.clientX, event.clientY);
            }}
            onFocus={(event) => {
              setActive(index);
              place(event.currentTarget);
            }}
            onClick={() => onSelect?.(item, index)}
          >
            <span className={styles.title}>{item.title}</span>
            <span className={styles.subtitle}>{item.subtitle}</span>
            <span className={styles.arrow} aria-hidden="true">
              ↗
            </span>
          </Tag>
        );
      })}
      {image && position && (
        <div
          className={styles.image}
          style={{
            ...position,
            backgroundImage: `url(${JSON.stringify(image)})`,
            "--hover-rotation": `${rotation}deg`,
          }}
          role={entries[active].alt ? "img" : undefined}
          aria-label={entries[active].alt || undefined}
        />
      )}
    </div>
  );
}