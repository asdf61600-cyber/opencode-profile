"use client";
import { useRef } from "react";
import styles from "./MagneticButton.module.css";
export default function MagneticButton({
  children,
  strength = 16,
  background = "#e7dffc",
  color = "#241c36",
  borderRadius = 999,
  className = "",
  style,
  disabled = false,
  onPointerMove,
  onPointerLeave,
  onBlur,
  ...buttonProps
}) {
  const ref = useRef(null);
  const reset = () => {
    ref.current?.style.setProperty("--magnet-x", "0px");
    ref.current?.style.setProperty("--magnet-y", "0px");
  };
  return (
    <button
      {...buttonProps}
      ref={ref}
      type={buttonProps.type || "button"}
      disabled={disabled}
      className={`${styles.root} ${className}`}
      style={{ background, color, borderRadius, ...style }}
      onPointerMove={(event) => {
        if (
          !disabled &&
          event.pointerType !== "touch" &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          const r = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--magnet-x",
            `${((event.clientX - r.left) / r.width - 0.5) * strength}px`,
          );
          event.currentTarget.style.setProperty(
            "--magnet-y",
            `${((event.clientY - r.top) / r.height - 0.5) * strength}px`,
          );
        }
        onPointerMove?.(event);
      }}
      onPointerLeave={(event) => {
        reset();
        onPointerLeave?.(event);
      }}
      onBlur={(event) => {
        reset();
        onBlur?.(event);
      }}
    >
      <span className={styles.content}>{children}</span>
      <span className={styles.sheen} aria-hidden="true" />
    </button>
  );
}