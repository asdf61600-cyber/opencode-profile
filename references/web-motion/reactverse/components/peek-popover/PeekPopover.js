"use client";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./PeekPopover.module.css";
export default function PeekPopover({
  trigger,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  label = "Details",
  color = "#d9b89c",
  background = "#302720",
  placement = "bottom",
  disabled = false,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultOpen);
  const active = open ?? internal;
  const id = useId();
  const root = useRef(null);
  const button = useRef(null);
  const change = (next) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  useEffect(() => {
    if (!active) return;
    const outside = (event) => {
      if (!root.current?.contains(event.target)) {
        if (open === undefined) setInternal(false);
        onOpenChange?.(false);
      }
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        if (open === undefined) setInternal(false);
        onOpenChange?.(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [active, open, onOpenChange]);
  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      style={{ "--color": color, "--background": background, ...style }}
      onBlur={(event) => {
        if (
          active &&
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          change(false);
      }}
    >
      <button
        ref={button}
        className={styles.trigger}
        type="button"
        disabled={disabled}
        aria-expanded={active}
        aria-controls={id}
        aria-label={typeof trigger === "string" ? undefined : label}
        onClick={() => change(!active)}
      >
        {trigger}
        <span aria-hidden="true" className={styles.plus}>
          +
        </span>
      </button>
      <div
        id={id}
        className={styles.panel}
        data-placement={placement}
        data-open={active}
        hidden={!active}
        role="region"
        aria-label={label}
      >
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}