"use client";
import { useState } from "react";
import styles from "./OrigamiReveal.module.css";
export default function OrigamiReveal({
  src = "",
  alt = "",
  cover,
  open,
  defaultOpen = false,
  onOpenChange,
  color = "#d4bfdc",
  inkColor = "#33283e",
  duration = 900,
  aspectRatio = "4 / 3",
  label = "Toggle folded cover",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultOpen);
  const expanded = open ?? internal;
  return (
    <div
      className={`${styles.root} ${className}`}
      data-open={expanded}
      style={{
        aspectRatio,
        "--paper": color,
        "--ink": inkColor,
        "--duration": `${Math.max(0, duration)}ms`,
        ...style,
      }}
    >
      <div
        className={styles.image}
        role="img"
        aria-label={alt}
        aria-hidden={!expanded}
        style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
      />
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={`${styles.fold} ${styles["fold" + i]}`}
          aria-hidden="true"
        >
          <div className={styles.face} />
          <div className={styles.back} />
        </div>
      ))}
      <span className={styles.cover} inert={expanded} aria-hidden={expanded}>
        {cover}
      </span>
      <button
        type="button"
        className={styles.trigger}
        aria-label={label}
        aria-expanded={expanded}
        onClick={() => {
          const next = !expanded;
          if (open === undefined) setInternal(next);
          onOpenChange?.(next);
        }}
      >
        <span aria-hidden="true">{expanded ? "−" : "＋"}</span>
      </button>
    </div>
  );
}