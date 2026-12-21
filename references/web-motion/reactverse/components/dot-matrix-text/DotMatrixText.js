"use client";
import styles from "./DotMatrixText.module.css";
const alphabet = {
  A: [126, 17, 17, 17, 126],
  B: [127, 73, 73, 73, 54],
  C: [62, 65, 65, 65, 34],
  D: [127, 65, 65, 34, 28],
  E: [127, 73, 73, 73, 65],
  F: [127, 9, 9, 9, 1],
  G: [62, 65, 73, 73, 122],
  H: [127, 8, 8, 8, 127],
  I: [0, 65, 127, 65, 0],
  J: [32, 64, 65, 63, 1],
  K: [127, 8, 20, 34, 65],
  L: [127, 64, 64, 64, 64],
  M: [127, 2, 12, 2, 127],
  N: [127, 4, 8, 16, 127],
  O: [62, 65, 65, 65, 62],
  P: [127, 9, 9, 9, 6],
  Q: [62, 65, 81, 33, 94],
  R: [127, 9, 25, 41, 70],
  S: [38, 73, 73, 73, 50],
  T: [1, 1, 127, 1, 1],
  U: [63, 64, 64, 64, 63],
  V: [31, 32, 64, 32, 31],
  W: [63, 64, 56, 64, 63],
  X: [99, 20, 8, 20, 99],
  Y: [3, 4, 120, 4, 3],
  Z: [97, 81, 73, 69, 67],
  0: [62, 81, 73, 69, 62],
  1: [0, 66, 127, 64, 0],
  2: [66, 97, 81, 73, 70],
  3: [33, 65, 69, 75, 49],
  4: [24, 20, 18, 127, 16],
  5: [39, 69, 69, 69, 57],
  6: [60, 74, 73, 73, 48],
  7: [1, 113, 9, 5, 3],
  8: [54, 73, 73, 73, 54],
  9: [6, 73, 73, 41, 30],
  " ": [0, 0, 0, 0, 0],
  ".": [0, 96, 96, 0, 0],
  ",": [0, 64, 32, 0, 0],
  ":": [0, 54, 54, 0, 0],
  "-": [8, 8, 8, 8, 8],
  "+": [8, 8, 62, 8, 8],
  "!": [0, 0, 95, 0, 0],
  "?": [2, 1, 81, 9, 6],
  "/": [32, 16, 8, 4, 2],
};
export default function DotMatrixText({
  text = "",
  color = "#e9b777",
  offColor = "#ffffff0c",
  background = "#1b1916",
  cellSize = 6,
  radius = 0.33,
  speed = 3,
  paused = false,
  glyphs,
  className = "",
  style,
}) {
  const lines = text.toUpperCase().split("\n"),
    columns = Math.max(
      1,
      ...lines.map((line) => Array.from(line).length * 6 - 1),
    ),
    rows = lines.length * 9 - 2;
  return (
    <div
      className={`${styles.root} ${className}`}
      role="img"
      aria-label={text || undefined}
      style={{
        background,
        "--color": color,
        "--off": offColor,
        "--speed": `${Math.max(0.5, speed)}s`,
        ...style,
      }}
    >
      {text && (
        <svg
          viewBox={`0 0 ${columns} ${rows}`}
          width={columns * Math.max(2, cellSize)}
          className={styles.display}
          aria-hidden="true"
          data-paused={paused}
        >
          {lines.flatMap((line, lineIndex) =>
            Array.from(line).flatMap((letter, charIndex) => {
              const shape =
                glyphs?.[letter] ?? alphabet[letter] ?? alphabet["?"];
              return Array.from({ length: 35 }, (_, i) => {
                const x = Math.floor(i / 7),
                  y = i % 7,
                  on = (shape[x] ?? 0) & (1 << y);
                return (
                  <circle
                    key={`${lineIndex}-${charIndex}-${i}`}
                    cx={charIndex * 6 + x + 0.5}
                    cy={lineIndex * 9 + y + 0.5}
                    r={Math.max(0.1, Math.min(0.48, radius))}
                    className={on ? styles.on : styles.off}
                    style={
                      on
                        ? { animationDelay: `${-(charIndex * 6 + x) * 0.06}s` }
                        : undefined
                    }
                  />
                );
              });
            }),
          )}
        </svg>
      )}
    </div>
  );
}