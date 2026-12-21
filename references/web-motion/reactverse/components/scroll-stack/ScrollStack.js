"use client";
import { useEffect, useRef } from "react";
import styles from "./ScrollStack.module.css";
const EMPTY = [];
export default function ScrollStack({
  items = EMPTY,
  height = 460,
  cardHeight = 280,
  gap = 70,
  stackOffset = 12,
  scaleStep = 0.06,
  onActiveChange,
  label = "Scrollable card stack",
  className = "",
  style,
}) {
  const rootRef = useRef(null),
    previous = useRef(-1);
  const entries = Array.isArray(items) ? items : EMPTY;
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cards = [...root.querySelectorAll("[data-stack-card]")],
      motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const progress = root.scrollTop / Math.max(1, cardHeight + gap);
      cards.forEach((card, index) => {
        const scale = motion.matches
          ? 1
          : Math.max(0.75, 1 - Math.max(0, progress - index) * scaleStep);
        card.style.setProperty("--stack-scale", String(scale));
      });
      const active = Math.max(
        0,
        Math.min(entries.length - 1, Math.round(progress)),
      );
      if (active !== previous.current) {
        previous.current = active;
        onActiveChange?.(active);
      }
    };
    root.addEventListener("scroll", update, { passive: true });
    motion.addEventListener("change", update);
    update();
    return () => {
      root.removeEventListener("scroll", update);
      motion.removeEventListener("change", update);
    };
  }, [entries.length, cardHeight, gap, scaleStep, onActiveChange]);
  if (!entries.length) return null;
  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className}`}
      style={{ height, ...style }}
      role="region"
      tabIndex={0}
      aria-label={label}
    >
      <div className={styles.stack}>
        {entries.map((item, index) => (
          <article
            key={item.id ?? index}
            data-stack-card
            className={styles.card}
            style={{
              height: cardHeight,
              marginBottom: index === entries.length - 1 ? 0 : gap,
              top: 20 + index * stackOffset,
              zIndex: index + 1,
              background: item.background || "#302a3b",
              color: item.color || "#f5efff",
            }}
            onFocus={(event) => {
              if (event.target !== event.currentTarget && rootRef.current)
                rootRef.current.scrollTo({
                  top: index * (cardHeight + gap),
                  behavior: "instant",
                });
            }}
          >
            {item.image && (
              <span
                className={styles.image}
                aria-hidden="true"
                style={{
                  backgroundImage: `url(${JSON.stringify(item.image)})`,
                }}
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
          </article>
        ))}
        <div
          style={{
            height: Math.max(
              0,
              (typeof height === "number" ? height : 460) - cardHeight - 40,
            ),
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}