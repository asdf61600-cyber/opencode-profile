"use client";
import { useId, useState } from "react";
import styles from "./EnvelopeCard.module.css";
export default function EnvelopeCard({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  label = "Open envelope",
  closeLabel = "Close envelope",
  color = "#b8a38d",
  paperColor = "#eee5d7",
  inkColor = "#43372d",
  sealColor = "#8d5b50",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultOpen),
    id = useId();
  const expanded = open ?? internal;
  return (
    <div
      className={`${styles.root} ${className}`}
      data-open={expanded}
      style={{
        "--color": color,
        "--paper": paperColor,
        "--ink": inkColor,
        "--seal": sealColor,
        ...style,
      }}
    >
      <div className={styles.envelope}>
        <div className={styles.back} />
        <div className={styles.flap} aria-hidden="true" />
        <div
          id={id}
          className={styles.letter}
          aria-hidden={!expanded}
          inert={!expanded}
        >
          {children}
        </div>
        <div className={styles.front} aria-hidden="true" />
        <button
          type="button"
          className={styles.toggle}
          aria-label={expanded ? closeLabel : label}
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => {
            if (open === undefined) setInternal(!expanded);
            onOpenChange?.(!expanded);
          }}
        >
          <span className={styles.seal} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
              <path d="m7 11 5 4 5-4" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}