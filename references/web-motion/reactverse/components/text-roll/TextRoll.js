"use client";
import { useState } from "react";
import styles from "./TextRoll.module.css";
export default function TextRoll({
  text = "",
  active,
  stagger = 25,
  duration = 500,
  direction = "up",
  color = "inherit",
  hoverColor = "#cfbae8",
  className = "",
  style,
}) {
  const [hovered, setHovered] = useState(false);
  const shown = active ?? hovered;
  return (
    <span
      className={`${styles.root} ${className}`}
      tabIndex={text ? 0 : undefined}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      data-active={shown}
      style={{
        color,
        "--roll-color": hoverColor,
        "--roll-direction": direction === "down" ? 1 : -1,
        "--roll-duration": `${Math.max(0, duration)}ms`,
        ...style,
      }}
    >
      <span className={styles.accessible}>{text}</span>
      <span className={styles.visual} aria-hidden="true">
        {Array.from(text.matchAll(/\S+|\s+/g)).map(
          ([word], tokenIndex, tokens) => {
            const offset = tokens
              .slice(0, tokenIndex)
              .reduce((count, [token]) => count + Array.from(token).length, 0);
            return /^\s+$/.test(word) ? (
              <span key={tokenIndex}>{word}</span>
            ) : (
              <span className={styles.word} key={tokenIndex}>
                {Array.from(word).map((letter, i) => (
                  <span className={styles.window} key={i}>
                    <span
                      className={styles.letter}
                      style={{
                        transitionDelay: `${(offset + i) * Math.max(0, stagger)}ms`,
                      }}
                    >
                      <span>{letter}</span>
                      <span className={styles.alternate}>{letter}</span>
                    </span>
                  </span>
                ))}
              </span>
            );
          },
        )}
      </span>
    </span>
  );
}