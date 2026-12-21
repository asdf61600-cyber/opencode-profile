"use client";
import { useId, useState } from "react";
import styles from "./SpringAccordion.module.css";
export default function SpringAccordion({
  items = [],
  value,
  defaultValue = null,
  onValueChange,
  accentColor = "#d2b4e3",
  background = "#1a161e",
  numbered = true,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value === undefined ? internal : value;
  const uid = useId();
  if (!items.length) return null;
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{ "--accent": accentColor, "--background": background, ...style }}
    >
      {items.map((item, index) => {
        const id = item.id ?? index;
        const open = current === id;
        return (
          <div className={styles.item} data-open={open} key={id}>
            <h3 className={styles.heading}>
              <button
                type="button"
                disabled={item.disabled}
                aria-expanded={open}
                aria-controls={`${uid}-panel-${index}`}
                id={`${uid}-trigger-${index}`}
                onClick={() => {
                  const next = open ? null : id;
                  if (value === undefined) setInternal(next);
                  onValueChange?.(next);
                }}
              >
                {numbered && (
                  <span className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
                <span className={styles.title}>{item.title}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.collapse}
              id={`${uid}-panel-${index}`}
              role="region"
              aria-labelledby={`${uid}-trigger-${index}`}
              inert={!open}
              aria-hidden={!open}
            >
              <div>
                <div className={styles.content}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}