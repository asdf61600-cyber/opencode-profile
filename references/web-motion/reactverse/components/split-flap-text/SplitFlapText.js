"use client";
import { useEffect, useState } from "react";
import styles from "./SplitFlapText.module.css";
const EMPTY = [];
export default function SplitFlapText({
  text = "",
  phrases = EMPTY,
  interval = 3000,
  paused = false,
  color = "#ede5d7",
  background = "#292622",
  duration = 550,
  stagger = 60,
  gap = 5,
  className = "",
  style,
}) {
  const [index, setIndex] = useState(0);
  const displayed = phrases.length ? phrases[index % phrases.length] : text;
  const [previous, setPrevious] = useState(displayed);
  const changed = previous !== displayed;
  const current = Array.from(displayed),
    old = Array.from(previous);
  const longest = phrases.reduce(
    (length, phrase) => Math.max(length, Array.from(phrase).length),
    0,
  );
  useEffect(() => {
    if (paused || phrases.length < 2 || interval <= 0) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % phrases.length),
      Math.max(
        interval,
        Math.max(0, duration) + longest * Math.max(0, stagger) + 100,
      ),
    );
    return () => clearInterval(timer);
  }, [phrases.length, interval, paused, duration, stagger, longest]);
  useEffect(() => {
    if (previous === displayed) return;
    const timer = setTimeout(
      () => setPrevious(displayed),
      Math.max(0, duration) +
        Math.max(current.length, old.length) * Math.max(0, stagger),
    );
    return () => clearTimeout(timer);
  }, [displayed, previous, duration, stagger, current.length, old.length]);
  return (
    <span
      className={`${styles.root} ${className}`}
      style={{
        "--ink": color,
        "--surface": background,
        "--duration": `${Math.max(0, duration)}ms`,
        gap,
        ...style,
      }}
    >
      <span className={styles.accessible}>{displayed}</span>
      {current.map((letter, i) => (
        <span key={i} className={styles.cell} aria-hidden="true">
          <span className={styles.base}>
            {letter === " " ? "\u00a0" : letter}
          </span>
          {changed && old[i] !== letter && (
            <span
              key={`${previous}-${displayed}`}
              className={styles.transition}
              style={{ animationDelay: `${i * Math.max(0, stagger)}ms` }}
            >
              <span className={styles.oldBottom}>
                <span>{old[i] || "\u00a0"}</span>
              </span>
              <span className={styles.top}>
                <span>{old[i] || "\u00a0"}</span>
              </span>
              <span className={styles.bottom}>
                <span>{letter === " " ? "\u00a0" : letter}</span>
              </span>
            </span>
          )}
          <i className={styles.seam} />
        </span>
      ))}
    </span>
  );
}