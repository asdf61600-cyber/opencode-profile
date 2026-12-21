"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./DraggableCardStack.module.css";
const EMPTY = [];
export default function DraggableCardStack({
  items = EMPTY,
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  cardHeight = 300,
  swipeThreshold = 80,
  rotation = 10,
  loop = true,
  label = "Card stack",
  className = "",
  style,
}) {
  const entries = Array.isArray(items) ? items : EMPTY;
  const [internal, setInternal] = useState(defaultIndex),
    [drag, setDrag] = useState(0),
    [leaving, setLeaving] = useState(0),
    [dragging, setDragging] = useState(false);
  const start = useRef(null),
    timer = useRef(null);
  const index = Math.max(
    0,
    Math.min(entries.length - 1, activeIndex ?? internal),
  );
  useEffect(() => () => clearTimeout(timer.current), []);
  const change = (direction) => {
    if (leaving || entries.length < 2) return;
    const next = loop
      ? (index + direction + entries.length) % entries.length
      : Math.max(0, Math.min(entries.length - 1, index + direction));
    if (next === index) {
      setDrag(0);
      return;
    }
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setLeaving(direction);
    setDrag(0);
    timer.current = setTimeout(
      () => {
        if (activeIndex === undefined) setInternal(next);
        onIndexChange?.(next);
        setLeaving(0);
      },
      reduce ? 0 : 220,
    );
  };
  const end = (event) => {
    if (start.current === null) return;
    const distance = event.clientX - start.current;
    start.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
    if (Math.abs(distance) >= Math.max(20, swipeThreshold))
      change(distance < 0 ? 1 : -1);
    else setDrag(0);
  };
  if (!entries.length) return null;
  const visible = Array.from(
    { length: Math.min(3, loop ? entries.length : entries.length - index) },
    (_, depth) => ({ item: entries[(index + depth) % entries.length], depth }),
  ).reverse();
  return (
    <div
      className={`${styles.root} ${className}`}
      style={style}
      role="group"
      aria-label={label}
    >
      <div className={styles.stage} style={{ height: cardHeight }}>
        {visible.map(({ item, depth }) => (
          <div
            key={item.id ?? (index + depth) % entries.length}
            className={styles.card}
            aria-hidden={depth > 0}
            inert={depth > 0}
            data-dragging={depth === 0 && dragging}
            style={{
              zIndex: 3 - depth,
              background: item.background || "#d7cee5",
              color: item.color || "#292232",
              transform:
                depth === 0
                  ? `translateX(${leaving ? -leaving * 120 : 0}%) translateX(${drag}px) rotate(${leaving ? -leaving * rotation * 2 : drag / 25}deg)`
                  : `translateY(${depth * 12}px) scale(${1 - depth * 0.055}) rotate(${depth % 2 ? -rotation * 0.3 : rotation * 0.3}deg)`,
              opacity: depth === 0 && leaving ? 0 : 1,
            }}
            onPointerDown={(event) => {
              if (
                depth ||
                leaving ||
                entries.length < 2 ||
                event.target.closest("button,a,input,select,textarea")
              )
                return;
              start.current = event.clientX;
              setDragging(true);
              event.currentTarget.setPointerCapture(event.pointerId);
              setDrag(0);
            }}
            onPointerMove={(event) => {
              if (start.current !== null && !depth)
                setDrag(event.clientX - start.current);
            }}
            onPointerUp={end}
            onPointerCancel={() => {
              start.current = null;
              setDragging(false);
              setDrag(0);
            }}
            onLostPointerCapture={() => {
              start.current = null;
              setDragging(false);
              setDrag(0);
            }}
          >
            {item.image && (
              <span
                className={styles.image}
                style={{
                  backgroundImage: `url(${JSON.stringify(item.image)})`,
                }}
                aria-hidden="true"
              />
            )}
            <div className={styles.content}>
              {item.content ?? (
                <>
                  {item.title && <h3>{item.title}</h3>}
                  {item.description && <p>{item.description}</p>}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.navigation}>
        <button
          type="button"
          aria-label="Previous card"
          disabled={
            entries.length < 2 || (!loop && index === 0) || Boolean(leaving)
          }
          onClick={() => change(-1)}
        >
          ←
        </button>
        <span aria-live="polite">
          {index + 1} / {entries.length}
        </span>
        <button
          type="button"
          aria-label="Next card"
          disabled={
            entries.length < 2 ||
            (!loop && index === entries.length - 1) ||
            Boolean(leaving)
          }
          onClick={() => change(1)}
        >
          →
        </button>
      </div>
    </div>
  );
}