"use client";
import { useId, useRef, useState } from "react";
import styles from "./TagComposer.module.css";
export default function TagComposer({
  value,
  defaultValue = [],
  onValueChange,
  label = "Tags",
  placeholder = "Add a tag",
  removeLabel,
  maxTags = 8,
  disabled = false,
  color = "#a8bec7",
  name,
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultValue),
    [draft, setDraft] = useState(""),
    id = useId(),
    input = useRef(null);
  const tags = value ?? internal,
    full = tags.length >= Math.max(1, maxTags);
  const change = (next) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };
  const add = () => {
    const tag = draft.trim();
    if (!tag || full) return;
    if (!tags.includes(tag)) change([...tags, tag]);
    setDraft("");
  };
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{ "--color": color, ...style }}
    >
      <label htmlFor={id}>{label}</label>
      <div className={styles.field}>
        {tags.map((tag, i) => (
          <span className={styles.tag} key={`${tag}-${i}`}>
            <span>{tag}</span>
            <button
              type="button"
              disabled={disabled}
              aria-label={removeLabel ? removeLabel(tag) : `Remove ${tag}`}
              onClick={() => {
                change(tags.filter((_, index) => index !== i));
                input.current?.focus();
              }}
            >
              ×
            </button>
            {name && (
              <input
                type="hidden"
                name={name}
                value={tag}
                disabled={disabled}
              />
            )}
          </span>
        ))}
        <input
          ref={input}
          id={id}
          value={draft}
          className={styles.input}
          disabled={disabled}
          readOnly={full}
          placeholder={full ? "" : placeholder}
          autoComplete="off"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            } else if (e.key === "Backspace" && !draft && tags.length) {
              e.preventDefault();
              change(tags.slice(0, -1));
            } else if (e.key === "Escape") setDraft("");
          }}
        />
      </div>
    </div>
  );
}