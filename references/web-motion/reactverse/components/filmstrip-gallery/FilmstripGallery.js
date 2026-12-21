"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./FilmstripGallery.module.css";
const EMPTY = [];
export default function FilmstripGallery({
  items = EMPTY,
  defaultIndex = 0,
  onIndexChange,
  onSelect,
  itemWidth = 260,
  imageHeight = 260,
  gap = 16,
  label = "Image gallery",
  className = "",
  style,
}) {
  const entries = Array.isArray(items) ? items : EMPTY;
  const [active, setActive] = useState(defaultIndex);
  const track = useRef(null);
  const selected = useRef(defaultIndex);
  const callback = useRef(onIndexChange);
  useEffect(() => {
    callback.current = onIndexChange;
  }, [onIndexChange]);
  useEffect(() => {
    const node = track.current;
    if (!node || !entries.length) return;
    let frame = 0,
      alive = true;
    const initial = Math.max(0, Math.min(entries.length - 1, defaultIndex));
    const child = node.children[initial];
    node.scrollLeft = child.offsetLeft - 12;
    function update() {
      if (!alive) return;
      const children = Array.from(node.children);
      let nearest = 0;
      children.forEach((item, index) => {
        if (
          Math.abs(item.offsetLeft - 12 - node.scrollLeft) <
          Math.abs(children[nearest].offsetLeft - 12 - node.scrollLeft)
        )
          nearest = index;
      });
      if (selected.current !== nearest) {
        selected.current = nearest;
        setActive(nearest);
        callback.current?.(nearest);
      }
    }
    const scroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    node.addEventListener("scroll", scroll, { passive: true });
    frame = requestAnimationFrame(update);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      node.removeEventListener("scroll", scroll);
    };
  }, [entries, defaultIndex]);
  function move(index, focus = false) {
    const node = track.current;
    if (!node) return;
    const target = Math.max(0, Math.min(entries.length - 1, index));
    const child = node.children[target];
    if (!child) return;
    node.scrollTo({
      left: child.offsetLeft - 12,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    if (focus) child.querySelector("button")?.focus({ preventScroll: true });
  }
  if (!entries.length) return null;
  const current = Math.max(0, Math.min(entries.length - 1, active));
  return (
    <section
      className={`${styles.root} ${className}`}
      aria-label={label}
      style={{
        "--film-width": `${Math.max(100, itemWidth)}px`,
        "--film-height": `${Math.max(80, imageHeight)}px`,
        "--film-gap": `${Math.max(0, gap)}px`,
        ...style,
      }}
    >
      <div
        ref={track}
        className={styles.track}
        onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
            return;
          event.preventDefault();
          const focused = Array.from(event.currentTarget.children).findIndex(
            (child) => child.contains(document.activeElement),
          );
          const index = focused < 0 ? current : focused;
          move(
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? entries.length - 1
                : index + (event.key === "ArrowRight" ? 1 : -1),
            true,
          );
        }}
      >
        {entries.map((item, index) => (
          <article
            key={item.id ?? index}
            className={styles.item}
            data-active={index === current}
          >
            <button
              type="button"
              className={styles.image}
              onClick={() => {
                move(index);
                onSelect?.(item, index);
              }}
              aria-label={item.title || item.alt || `Image ${index + 1}`}
              style={{
                backgroundImage: item.image
                  ? `url(${JSON.stringify(item.image)})`
                  : undefined,
              }}
            />
            <div className={styles.caption}>
              <span className={styles.number}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                {item.title && (
                  <span className={styles.title}>{item.title}</span>
                )}
                {item.description && <p>{item.description}</p>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <nav className={styles.navigation} aria-label={`${label} navigation`}>
        <span className={styles.count}>
          {String(current + 1).padStart(2, "0")}{" "}
          <span>/ {String(entries.length).padStart(2, "0")}</span>
        </span>
        <div>
          <button
            type="button"
            aria-label="Previous image"
            disabled={current === 0}
            onClick={() => move(current - 1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next image"
            disabled={current === entries.length - 1}
            onClick={() => move(current + 1)}
          >
            →
          </button>
        </div>
      </nav>
    </section>
  );
}