"use client";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./HoldButton.module.css";
export default function HoldButton({
  children,
  completedLabel = "Confirmed",
  holdDuration = 1200,
  onComplete,
  resetAfter = 2000,
  accentColor = "#d8c3ee",
  background = "#292330",
  color = "#eee8f4",
  disabled = false,
  className = "",
  style,
}) {
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);
  const running = useRef(false),
    frame = useRef(0),
    timer = useRef(0),
    done = useRef(false);
  const instructions = useId();
  function cancel() {
    running.current = false;
    cancelAnimationFrame(frame.current);
    if (!done.current) setProgress(0);
  }
  useEffect(() => {
    const blur = () => {
      running.current = false;
      cancelAnimationFrame(frame.current);
      if (!done.current) setProgress(0);
    };
    window.addEventListener("blur", blur);
    return () => {
      running.current = false;
      cancelAnimationFrame(frame.current);
      clearTimeout(timer.current);
      window.removeEventListener("blur", blur);
    };
  }, []);
  useEffect(() => {
    if (disabled) {
      running.current = false;
      cancelAnimationFrame(frame.current);
    }
  }, [disabled]);
  function start() {
    if (disabled || done.current || running.current) return;
    running.current = true;
    const started = performance.now();
    function tick(now) {
      if (!running.current) return;
      const next = Math.min(1, (now - started) / Math.max(100, holdDuration));
      setProgress(next);
      if (next === 1) {
        running.current = false;
        done.current = true;
        setCompleted(true);
        if (resetAfter > 0)
          timer.current = setTimeout(() => {
            done.current = false;
            setCompleted(false);
            setProgress(0);
          }, resetAfter);
        onComplete?.();
      } else frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }
  return (
    <>
      <button
        type="button"
        className={`${styles.root} ${className}`}
        style={{ "--hold-accent": accentColor, background, color, ...style }}
        disabled={disabled}
        aria-describedby={instructions}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          start();
        }}
        onPointerMove={(event) => {
          if (!running.current) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            cancel();
        }}
        onPointerUp={cancel}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
        onBlur={cancel}
        onKeyDown={(event) => {
          if (event.key === " " || event.key === "Enter") {
            event.preventDefault();
            if (!event.repeat) start();
          }
        }}
        onKeyUp={(event) => {
          if (event.key === " " || event.key === "Enter") {
            event.preventDefault();
            cancel();
          }
        }}
        data-completed={completed}
      >
        <span
          className={styles.fill}
          style={{
            transform: `scaleX(${disabled && !completed ? 0 : progress})`,
          }}
          aria-hidden="true"
        />
        <span className={styles.content}>
          <span>{completed ? completedLabel : children}</span>
          <span className={styles.indicator} aria-hidden="true">
            {completed
              ? "✓"
              : `${Math.round((disabled ? 0 : progress) * 100)}%`}
          </span>
        </span>
      </button>
      <span id={instructions} className={styles.hidden}>
        Hold for {Math.max(100, holdDuration) / 1000} seconds to confirm.
        Release early to cancel.
      </span>
      <span className={styles.hidden} role="status">
        {completed ? completedLabel : null}
      </span>
    </>
  );
}