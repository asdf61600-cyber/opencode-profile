"use client";
import { useEffect, useState } from "react";
import styles from "./ShutterGallery.module.css";
const EMPTY = [];
export default function ShutterGallery({
  items = EMPTY,
  defaultIndex = 0,
  onIndexChange,
  strips = 7,
  duration = 800,
  stagger = 60,
  height = 400,
  borderRadius = 14,
  label = "Image gallery",
  className = "",
  style,
}) {
  const entries = Array.isArray(items) ? items : EMPTY;
  const [selection, setSelection] = useState({
    current: defaultIndex,
    previous: defaultIndex,
    revision: 0,
    animating: false,
  });
  const current = Math.max(0, Math.min(entries.length - 1, selection.current)),
    previous = Math.max(0, Math.min(entries.length - 1, selection.previous));
  const count = Math.max(2, Math.min(20, Math.round(strips)));
  useEffect(() => {
    if (!selection.animating) return;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : Math.max(0, duration) + (count - 1) * Math.max(0, stagger);
    const timer = setTimeout(
      () =>
        setSelection((previous) =>
          previous.revision === selection.revision
            ? { ...previous, animating: false }
            : previous,
        ),
      delay,
    );
    return () => clearTimeout(timer);
  }, [selection.animating, selection.revision, count, duration, stagger]);
  function select(index) {
    const next = (index + entries.length) % entries.length;
    if (next === current) return;
    setSelection({
      current: next,
      previous: current,
      revision: selection.revision + 1,
      animating: true,
    });
    onIndexChange?.(next);
  }
  if (!entries.length) return null;
  const item = entries[current],
    old = entries[previous];
  const image = (url) => (url ? `url(${JSON.stringify(url)})` : undefined);
  return (
    <section
      className={`${styles.root} ${className}`}
      aria-label={label}
      style={{
        height,
        borderRadius,
        "--shutter-duration": `${Math.max(0, duration)}ms`,
        ...style,
      }}
    >
      <div
        className={styles.old}
        aria-hidden="true"
        style={{
          backgroundImage: image(selection.animating ? old.image : item.image),
        }}
      />
      {selection.animating && (
        <div
          className={styles.shutters}
          aria-hidden="true"
          key={selection.revision}
          style={{ gridTemplateColumns: `repeat(${count},minmax(0,1fr))` }}
        >
          {Array.from({ length: count }, (_, i) => (
            <div
              key={i}
              className={styles.shutter}
              style={{ animationDelay: `${i * Math.max(0, stagger)}ms` }}
            >
              <span
                style={{
                  width: `${count * 100}%`,
                  left: `${-i * 100}%`,
                  backgroundImage: image(item.image),
                }}
              />
            </div>
          ))}
        </div>
      )}
      <div className={styles.scrim} />
      <div className={styles.caption}>
        <span className={styles.count}>
          {String(current + 1).padStart(2, "0")} /{" "}
          {String(entries.length).padStart(2, "0")}
        </span>
        <div aria-live="polite">
          {item.title && <h3>{item.title}</h3>}
          {item.description && <p>{item.description}</p>}
          <span className={styles.accessible}>{item.alt}</span>
        </div>
      </div>
      <nav className={styles.navigation} aria-label={`${label} navigation`}>
        <button
          type="button"
          onClick={() => select(current - 1)}
          disabled={entries.length < 2}
          aria-label="Previous image"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => select(current + 1)}
          disabled={entries.length < 2}
          aria-label="Next image"
        >
          →
        </button>
      </nav>
    </section>
  );
}