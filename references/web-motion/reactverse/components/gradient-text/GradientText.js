"use client";
import styles from "./GradientText.module.css";
export default function GradientText({
  text = "",
  colors = ["#f6b8a4", "#eee5ff", "#a99bff", "#f6b8a4"],
  duration = 6,
  angle = 110,
  animated = true,
  className = "",
  style,
}) {
  const palette = Array.isArray(colors) && colors.length ? colors : ["#eee5ff"];
  const stops = palette.length === 1 ? [palette[0], palette[0]] : palette;
  return (
    <span
      className={`${styles.root} ${className}`}
      data-animated={animated}
      style={{
        "--gt-gradient": `linear-gradient(${angle}deg, ${stops.join(", ")})`,
        "--gt-duration": `${Math.max(0.1, duration)}s`,
        ...style,
      }}
    >
      {text}
    </span>
  );
}