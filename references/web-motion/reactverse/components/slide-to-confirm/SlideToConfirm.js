"use client";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./SlideToConfirm.module.css";
export default function SlideToConfirm({
  label = "Slide to confirm",
  completedLabel = "Confirmed",
  onConfirm,
  threshold = 0.9,
  resetAfter = 2500,
  accentColor = "#d5bee6",
  background = "#27212e",
  disabled = false,
  className = "",
  style,
}) {
  const [progress, setProgress] = useState(0),
    [complete, setComplete] = useState(false),
    [dragging, setDragging] = useState(false);
  const root = useRef(null),
    drag = useRef(null),
    latest = useRef(0),
    done = useRef(false),
    timer = useRef(0);
  const instructions = useId();
  useEffect(() => {
    const cancel = () => {
      drag.current = null;
      setDragging(false);
      if (!done.current) {
        latest.current = 0;
        setProgress(0);
      }
    };
    window.addEventListener("blur", cancel);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("blur", cancel);
    };
  }, []);
  useEffect(() => {
    if (!disabled) return;
    const frame = requestAnimationFrame(() => {
      drag.current = null;
      setDragging(false);
      if (!done.current) {
        latest.current = 0;
        setProgress(0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [disabled]);
  function reset() {
    drag.current = null;
    setDragging(false);
    if (!done.current) {
      latest.current = 0;
      setProgress(0);
    }
  }
  function confirm() {
    if (disabled || done.current) return;
    done.current = true;
    latest.current = 1;
    setProgress(1);
    setComplete(true);
    setDragging(false);
    drag.current = null;
    if (resetAfter > 0)
      timer.current = setTimeout(() => {
        done.current = false;
        latest.current = 0;
        setProgress(0);
        setComplete(false);
      }, resetAfter);
    onConfirm?.();
  }
  function release() {
    if (!disabled && latest.current >= Math.max(0.5, Math.min(1, threshold)))
      confirm();
    else reset();
  }
  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      data-dragging={dragging}
      data-complete={complete}
      data-disabled={disabled}
      style={{
        background,
        "--slide-accent": accentColor,
        "--slide-progress": progress,
        ...style,
      }}
    >
      <span className={styles.fill} aria-hidden="true" />
      <span
        className={styles.label}
        style={{ opacity: complete ? 1 : 1 - progress }}
        aria-hidden="true"
      >
        {complete ? completedLabel : label}
      </span>
      <div className={styles.rail}>
        <button
          type="button"
          className={styles.thumb}
          disabled={disabled || complete}
          aria-label={complete ? completedLabel : label}
          aria-describedby={instructions}
          onPointerDown={(event) => {
            if (event.button !== 0 || disabled || complete) return;
            event.preventDefault();
            event.currentTarget.focus({ preventScroll: true });
            const width = root.current?.clientWidth;
            if (!width) return;
            drag.current = {
              x: event.clientX,
              travel: Math.max(1, width - 64),
            };
            event.currentTarget.setPointerCapture(event.pointerId);
            setDragging(true);
          }}
          onPointerMove={(event) => {
            if (!drag.current || disabled) return;
            const value = Math.max(
              0,
              Math.min(
                1,
                (event.clientX - drag.current.x) / drag.current.travel,
              ),
            );
            latest.current = value;
            setProgress(value);
          }}
          onPointerUp={() => {
            if (drag.current) release();
          }}
          onPointerCancel={reset}
          onLostPointerCapture={reset}
          onBlur={reset}
          onClick={(event) => {
            if (event.detail === 0) confirm();
          }}
        >
          <span aria-hidden="true">{complete ? "✓" : "→"}</span>
        </button>
      </div>
      <span id={instructions} className={styles.accessible}>
        Drag to the end, or press Enter or Space to confirm.
      </span>
      <span className={styles.accessible} role="status">
        {complete ? completedLabel : ""}
      </span>
    </div>
  );
}