"use client";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./CommandPalette.module.css";
const EMPTY = [];
export default function CommandPalette({
  items = EMPTY,
  open = false,
  onOpenChange,
  onSelect,
  inline = false,
  placeholder = "Search commands…",
  emptyLabel = "No matching commands",
  label = "Command menu",
  closeOnSelect = true,
  accentColor = "#d9c6ef",
  className = "",
  style,
}) {
  const entries = Array.isArray(items) ? items : EMPTY;
  const [query, setQuery] = useState(""),
    [active, setActive] = useState(0);
  const dialog = useRef(null),
    input = useRef(null);
  const id = useId().replaceAll(":", "");
  const filtered = entries.filter((item) =>
    `${item.label ?? ""} ${item.keywords ?? ""} ${item.group ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const selected = Math.max(0, Math.min(filtered.length - 1, active));
  useEffect(() => {
    if (inline) return;
    const node = dialog.current;
    if (!node) return;
    let frame;
    if (open) {
      if (!node.open) node.showModal();
      frame = requestAnimationFrame(() => {
        if (node.isConnected && node.open) input.current?.focus();
      });
    } else if (node.open) node.close();
    return () => {
      cancelAnimationFrame(frame);
      if (node.open) node.close();
    };
  }, [open, inline]);
  function choose(item) {
    if (!item || item.disabled) return;
    onSelect?.(item);
    if (closeOnSelect && !inline) onOpenChange?.(false);
  }
  const content = (
    <>
      <div className={styles.search}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          ref={input}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          placeholder={placeholder}
          aria-label={placeholder}
          role="combobox"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls={`${id}-list`}
          aria-activedescendant={
            filtered.length ? `${id}-${selected}` : undefined
          }
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (filtered.length) {
                const next =
                  (selected +
                    (event.key === "ArrowDown" ? 1 : -1) +
                    filtered.length) %
                  filtered.length;
                setActive(next);
                document
                  .getElementById(`${id}-${next}`)
                  ?.scrollIntoView({ block: "nearest" });
              }
            } else if (event.key === "Enter") {
              event.preventDefault();
              choose(filtered[selected]);
            } else if (event.key === "Escape") {
              event.preventDefault();
              if (query) {
                setQuery("");
                setActive(0);
              } else onOpenChange?.(false);
            }
          }}
        />
        {!inline && (
          <button
            className={styles.close}
            type="button"
            aria-label="Close command menu"
            onClick={() => onOpenChange?.(false)}
          >
            esc
          </button>
        )}
      </div>
      <div
        id={`${id}-list`}
        className={styles.results}
        role="listbox"
        aria-label={label}
      >
        {filtered.map((item, index) => (
          <div key={item.id ?? index}>
            {item.group && item.group !== filtered[index - 1]?.group && (
              <div className={styles.group} role="presentation">
                {item.group}
              </div>
            )}
            <button
              id={`${id}-${index}`}
              type="button"
              role="option"
              aria-selected={index === selected}
              aria-disabled={item.disabled || undefined}
              tabIndex={-1}
              className={styles.option}
              onPointerEnter={() => setActive(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(item)}
            >
              {item.icon != null && (
                <span className={styles.icon} aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span className={styles.copy}>
                <span>{item.label}</span>
                {item.description && <small>{item.description}</small>}
              </span>
              {item.shortcut && <kbd>{item.shortcut}</kbd>}
              <span className={styles.enter} aria-hidden="true">
                ↵
              </span>
            </button>
          </div>
        ))}
        {!filtered.length && (
          <p className={styles.empty} role="status">
            {emptyLabel}
          </p>
        )}
      </div>
      <div className={styles.footer} aria-hidden="true">
        <span>
          <kbd>↑</kbd>
          <kbd>↓</kbd> Navigate
        </span>
        <span>
          <kbd>↵</kbd> Select
        </span>
      </div>
    </>
  );
  const shared = {
    className: `${styles.root} ${className}`,
    style: { "--command-accent": accentColor, ...style },
    "aria-label": label,
  };
  return inline ? (
    <section {...shared}>{content}</section>
  ) : (
    <dialog
      ref={dialog}
      {...shared}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange?.(false);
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
            onOpenChange?.(false);
        }
      }}
    >
      {content}
    </dialog>
  );
}