"use client";
import { useState } from "react";
import styles from "./StampButton.module.css";
export default function StampButton({
  children,
  color = "#c7755d",
  background = "#231917",
  disabled = false,
  type = "button",
  onClick,
  className = "",
  style,
  ...rest
}) {
  const [press, setPress] = useState(0);
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled}
      className={`${styles.root} ${className}`}
      style={{ "--color": color, "--background": background, ...style }}
      onClick={(event) => {
        setPress((n) => n + 1);
        onClick?.(event);
      }}
    >
      <span className={styles.face}>{children}</span>
      {press > 0 && (
        <span key={press} className={styles.imprint} aria-hidden="true" />
      )}
    </button>
  );
}