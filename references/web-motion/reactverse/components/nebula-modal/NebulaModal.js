"use client";
import { useEffect, useId, useRef } from "react";
import styles from "./NebulaModal.module.css";
export default function NebulaModal({
  open = false,
  onClose,
  title = "",
  subtitle = "",
  body = "",
  children,
  primaryLabel = "",
  secondaryLabel = "",
  onPrimaryClick,
  onSecondaryClick,
  colors = ["#101218", "#7c83ff", "#b5f5d1"],
  intensity = 0.9,
  minHeight = 260,
  closeLabel = "Close dialog",
  className = "",
  style,
}) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={`${styles.root} ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const r = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < r.left ||
            event.clientX > r.right ||
            event.clientY < r.top ||
            event.clientY > r.bottom
          )
            onClose?.();
        }
      }}
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : closeLabel}
      style={{
        "--nm-base": colors[0] || "#101218",
        "--nm-accent": colors[1] || "#7c83ff",
        "--nm-highlight": colors[2] || "#b5f5d1",
        "--nm-intensity": intensity,
        minHeight,
        ...style,
      }}
    >
      <button
        type="button"
        className={styles.close}
        aria-label={closeLabel}
        onClick={onClose}
      >
        ×
      </button>
      <div className={styles.content}>
        {title && (
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
        )}
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {body && <p className={styles.body}>{body}</p>}
        {children}
        {(primaryLabel || secondaryLabel) && (
          <div className={styles.actions}>
            {secondaryLabel && (
              <button
                type="button"
                className={styles.secondary}
                onClick={onSecondaryClick || onClose}
              >
                {secondaryLabel}
              </button>
            )}
            {primaryLabel && (
              <button
                type="button"
                className={styles.primary}
                onClick={onPrimaryClick}
              >
                {primaryLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}