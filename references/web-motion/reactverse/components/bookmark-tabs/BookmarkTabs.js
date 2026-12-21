"use client";
import { useId, useRef, useState } from "react";
import styles from "./BookmarkTabs.module.css";
export default function BookmarkTabs({
  items = [],
  value,
  defaultValue,
  onValueChange,
  label = "Sections",
  color = "#caa682",
  background = "#292421",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue);
  const id = useId();
  const refs = useRef([]);
  const chosen = value ?? internal ?? items[0]?.value;
  const index = Math.max(
    0,
    items.findIndex((item) => item.value === chosen),
  );
  const select = (i) => {
    if (value === undefined) setInternal(items[i].value);
    onValueChange?.(items[i].value);
  };
  const keyDown = (event, i) => {
    let next;
    if (event.key === "ArrowRight") next = (i + 1) % items.length;
    else if (event.key === "ArrowLeft")
      next = (i - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else return;
    event.preventDefault();
    select(next);
    refs.current[next]?.focus();
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{ "--color": color, "--background": background, ...style }}
    >
      {items.length > 0 && (
        <>
          <div role="tablist" aria-label={label} className={styles.tabs}>
            {items.map((item, i) => (
              <button
                key={item.value ?? i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                id={`${id}-tab-${i}`}
                aria-controls={`${id}-panel-${i}`}
                type="button"
                role="tab"
                aria-selected={index === i}
                tabIndex={index === i ? 0 : -1}
                className={styles.tab}
                onClick={() => select(i)}
                onKeyDown={(event) => keyDown(event, i)}
              >
                <span className={styles.number} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          {items.map((item, i) => (
            <div
              key={item.value ?? i}
              role="tabpanel"
              id={`${id}-panel-${i}`}
              aria-labelledby={`${id}-tab-${i}`}
              hidden={i !== index}
              tabIndex={0}
              className={styles.panel}
            >
              {item.content}
            </div>
          ))}
        </>
      )}
    </div>
  );
}