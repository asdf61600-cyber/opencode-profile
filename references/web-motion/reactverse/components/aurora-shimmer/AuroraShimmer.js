"use client";
import React from "react";
import styles from "./AuroraShimmer.module.css";

export default function AuroraShimmer({
  label = "Click me",
  variant = "primary",
  size = "md",
  onClick,
  accentColor = "#b5f5d1",
  textColor = "#14271b",
  borderRadius = 10,
  style,
  children,
  className = "",
  ...rest
}) {
  const classes = [
    styles.button,
    className,
    styles[`variant_${variant}`] || "",
    styles[`size_${size}`] || "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={classes}
      onClick={onClick}
      type="button"
      style={{
        "--shimmer-accent": accentColor,
        "--shimmer-text": textColor,
        borderRadius,
        ...style,
      }}
      {...rest}
    >
      {children ?? label}
    </button>
  );
}