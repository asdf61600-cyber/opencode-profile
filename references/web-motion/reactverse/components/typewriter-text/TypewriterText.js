"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import styles from "./TypewriterText.module.css";
const EMPTY = [];
function subscribe(callback) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
function snapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
export default function TypewriterText({
  phrases = EMPTY,
  typingSpeed = 80,
  deletingSpeed = 40,
  pause = 1400,
  loop = true,
  cursorColor = "#cdb5eb",
  prefix = "",
  className = "",
  style,
}) {
  const items = Array.isArray(phrases) ? phrases : EMPTY;
  const reduced = useSyncExternalStore(subscribe, snapshot, () => false);
  const [frame, setFrame] = useState({ index: 0, text: "" });
  useEffect(() => {
    if (!items.length || reduced) return;
    let timer,
      index = 0,
      count = 0,
      deleting = false,
      active = true;
    const tick = () => {
      if (!active) return;
      const letters = Array.from(String(items[index]));
      count = deleting
        ? Math.max(0, count - 1)
        : Math.min(letters.length, count + 1);
      setFrame({ index, text: letters.slice(0, count).join("") });
      let delay = Math.max(10, deleting ? deletingSpeed : typingSpeed);
      if (!deleting && count === letters.length) {
        if (!loop && index === items.length - 1) return;
        deleting = true;
        delay = Math.max(0, pause);
      } else if (deleting && count === 0) {
        deleting = false;
        index = (index + 1) % items.length;
        delay = Math.max(10, typingSpeed);
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, Math.max(10, typingSpeed));
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [items, typingSpeed, deletingSpeed, pause, loop, reduced]);
  const phrase = String(
    items[reduced ? 0 : Math.min(frame.index, items.length - 1)] ?? "",
  );
  const longest = items.reduce(
    (longest, item) =>
      String(item).length > longest.length ? String(item) : longest,
    "",
  );
  return (
    <span
      className={`${styles.root} ${className}`}
      style={{ "--typewriter-cursor": cursorColor, ...style }}
    >
      <span className={styles.accessible}>
        {prefix}
        {phrase}
      </span>
      <span aria-hidden="true" className={styles.visual}>
        {prefix && <span>{prefix}</span>}
        <span className={styles.slot}>
          <span className={styles.measure}>{longest}</span>
          <span>
            {!items.length ? "" : reduced ? phrase : frame.text}
            <i className={styles.cursor} />
          </span>
        </span>
      </span>
    </span>
  );
}