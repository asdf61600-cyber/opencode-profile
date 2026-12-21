"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ScrambleText.module.css";
export default function ScrambleText({
  text = "",
  duration = 900,
  characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  trigger = "hover",
  color = "currentColor",
  scrambleColor = "#8d82ba",
  className = "",
  style,
}) {
  const rootRef = useRef(null),
    frame = useRef(0);
  const [result, setResult] = useState(null);
  const run = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      duration <= 0
    ) {
      setResult(null);
      return;
    }
    const letters = Array.from(text),
      pool = Array.from(characters || "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    const start = performance.now();
    let last = 0;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      if (progress === 1) {
        setResult(null);
        return;
      }
      if (now - last > 32) {
        last = now;
        const revealed = Math.floor(progress * letters.length);
        setResult({
          text: letters
            .map((letter, i) =>
              i < revealed || /\s/.test(letter)
                ? letter
                : pool[Math.floor(Math.random() * pool.length)],
            )
            .join(""),
          revealed,
        });
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [text, duration, characters]);
  useEffect(() => {
    const element = rootRef.current;
    if (trigger === "view") {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            run();
            observer.disconnect();
          }
        },
        { threshold: 0.5 },
      );
      if (element) observer.observe(element);
      return () => {
        observer.disconnect();
        cancelAnimationFrame(frame.current);
      };
    }
    frame.current = requestAnimationFrame(() => setResult(null));
    return () => cancelAnimationFrame(frame.current);
  }, [run, trigger]);
  const interactive = trigger === "hover";
  return (
    <span
      ref={rootRef}
      className={`${styles.root} ${className}`}
      style={{ "--scramble-color": scrambleColor, color, ...style }}
      tabIndex={interactive ? 0 : undefined}
      onPointerEnter={interactive ? run : undefined}
      onFocus={interactive ? run : undefined}
    >
      <span className={styles.accessible}>{text}</span>
      <span className={styles.measure} aria-hidden="true">
        {text}
      </span>
      <span className={styles.letters} aria-hidden="true">
        {Array.from(result?.text ?? text).map((letter, i) => (
          <span
            key={i}
            data-unresolved={result != null && i >= result.revealed}
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}