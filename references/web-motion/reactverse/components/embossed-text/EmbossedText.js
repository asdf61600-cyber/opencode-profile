"use client";
import styles from "./EmbossedText.module.css";
export default function EmbossedText({
  text = "",
  color = "#a9a39a",
  highlight = "#fff5df",
  shadow = "#27221b",
  depth = 2,
  interactive = true,
  className = "",
  style,
}) {
  const move = (event) => {
    if (!interactive) return;
    const node = event.currentTarget,
      box = node.getBoundingClientRect();
    const x = (event.clientX - box.left) / Math.max(1, box.width);
    node.style.setProperty("--light", `${Math.round(30 + x * 70)}deg`);
    node.style.setProperty(
      "--dx",
      `${((x - 0.5) * Math.max(0, depth) * 2).toFixed(2)}px`,
    );
  };
  return (
    <span
      className={`${styles.root} ${className}`}
      onPointerMove={move}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--light");
        e.currentTarget.style.removeProperty("--dx");
      }}
      style={{
        "--face": color,
        "--highlight": highlight,
        "--shadow": shadow,
        "--depth": `${Math.max(0, depth)}px`,
        ...style,
      }}
    >
      <span className={styles.shadow} aria-hidden="true">
        {text}
      </span>
      <span className={styles.face}>{text}</span>
    </span>
  );
}