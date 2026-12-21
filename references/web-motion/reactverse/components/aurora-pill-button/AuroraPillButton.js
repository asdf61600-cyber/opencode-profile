"use client";
import React from "react";
import styles from "./AuroraPillButton.module.css";

export default function AuroraPillButton({
  children,
  isActive = false,
  className = "",
  accentColor = "#c4bbff",
  style,
  onPointerMove,
  onPointerLeave,
  ...rest
}) {
  const isActiveBool =
    isActive === true ||
    isActive === "true" ||
    isActive === 1 ||
    isActive === "1";

  const classes = [
    styles.button,
    isActiveBool ? styles.buttonActive : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handlePointerMove = (event) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    target.style.setProperty("--vt-glow-x", `${x}%`);
    target.style.setProperty("--vt-glow-y", `${y}%`);

    if (typeof onPointerMove === "function") {
      onPointerMove(event);
    }
  };

  const handlePointerLeave = (event) => {
    if (typeof onPointerLeave === "function") {
      onPointerLeave(event);
    }
  };

  return (
    <button
      type="button"
      className={classes}
      style={{ "--pill-accent": accentColor, ...style }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      {children}
    </button>
  );
}