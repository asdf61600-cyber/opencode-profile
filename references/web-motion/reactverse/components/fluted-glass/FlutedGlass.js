"use client";
import { useState } from "react";
import styles from "./FlutedGlass.module.css";
export default function FlutedGlass({
  src = "",
  alt = "",
  strips = 14,
  distortion = 1.6,
  revealed,
  label = "Focus to reveal the image",
  aspectRatio = "4 / 3",
  duration = 650,
  className = "",
  style,
}) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const clear = revealed ?? (hover || focus);
  const count = Math.max(3, Math.min(40, Math.round(strips)));
  return (
    <div
      className={`${styles.root} ${className}`}
      data-clear={clear}
      style={{
        aspectRatio,
        "--distortion": Math.max(1, distortion),
        "--duration": `${Math.max(0, duration)}ms`,
        ...style,
      }}
    >
      <span
        className={styles.image}
        role="img"
        aria-label={alt}
        style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
      />
      <div className={styles.glass} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <span className={styles.strip} key={i}>
            <span
              className={styles.refraction}
              style={{
                backgroundImage: `url(${JSON.stringify(src)})`,
                left: `${Number(((-i / count) * 100).toFixed(4))}cqw`,
                transformOrigin: `${Number((((i + 0.5) / count) * 100).toFixed(4))}% 50%`,
              }}
            />
            <i />
          </span>
        ))}
      </div>
      <button
        type="button"
        className={styles.surface}
        aria-label={label}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
      />
    </div>
  );
}