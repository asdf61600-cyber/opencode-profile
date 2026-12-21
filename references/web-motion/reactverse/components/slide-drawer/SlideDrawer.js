"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./SlideDrawer.module.css";
export default function SlideDrawer({
  trigger,
  children,
  title,
  footer,
  open,
  defaultOpen = false,
  onOpenChange,
  closeLabel = "Close panel",
  label = "Panel",
  side = "right",
  width = 420,
  color = "#d4bea6",
  background = "#26221e",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultOpen),
    dialog = useRef(null);
  const active = open ?? internal;
  const change = (next) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (active && !el.open) el.showModal();
    if (!active && el.open) el.close();
  }, [active]);
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        "--color": color,
        "--background": background,
        "--width": `${Math.max(240, width)}px`,
        ...style,
      }}
    >
      {trigger && (
        <button
          className={styles.trigger}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={active}
          onClick={() => change(true)}
        >
          {trigger}
          <span aria-hidden="true">↗</span>
        </button>
      )}
      <dialog
        ref={dialog}
        className={styles.dialog}
        data-side={side}
        aria-label={typeof title === "string" ? title : label}
        onClose={() => {
          if (active) change(false);
        }}
        onCancel={(e) => {
          e.preventDefault();
          change(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) change(false);
        }}
      >
        <section className={styles.panel}>
          <header className={styles.header}>
            <div>{title}</div>
            <button
              type="button"
              aria-label={closeLabel}
              onClick={() => change(false)}
            >
              ×
            </button>
          </header>
          <div className={styles.body}>{children}</div>
          {footer && <footer className={styles.footer}>{footer}</footer>}
        </section>
      </dialog>
    </div>
  );
}