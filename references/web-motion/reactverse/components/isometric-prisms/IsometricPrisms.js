"use client";
import styles from "./IsometricPrisms.module.css";
export default function IsometricPrisms({
  color = "#9cabc9",
  background = "#141923",
  gridSize = 5,
  speed = 5,
  paused = false,
  height = 420,
  children,
  className = "",
  style,
}) {
  const n = Math.max(2, Math.min(8, Math.round(gridSize))),
    unit = 190 / n;
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        height,
        background,
        "--color": color,
        "--speed": `${Math.max(1, speed)}s`,
        ...style,
      }}
    >
      <svg
        className={styles.art}
        viewBox="0 0 440 380"
        aria-hidden="true"
        data-paused={paused}
      >
        {Array.from({ length: n * 2 - 1 }, (_, diagonal) =>
          Array.from({ length: n }, (_, x) => {
            const y = diagonal - x;
            if (y < 0 || y >= n) return null;
            const px = 220 + (x - y) * unit,
              py = 110 + (x + y) * unit * 0.5,
              h = 25 + ((x * 7 + y * 11) % 5) * 9,
              w = unit * 0.86;
            return (
              <g
                key={`${x}-${y}`}
                transform={`translate(${px.toFixed(2)} ${py.toFixed(2)})`}
              >
                <path
                  d={`M0 2L${w} ${w * 0.5 + 2}L0 ${w + 2}L${-w} ${w * 0.5 + 2}Z`}
                  fill="#000"
                  opacity=".25"
                />
                <g
                  className={styles.prism}
                  style={{ "--delay": `${-(x + y) * 0.45}s` }}
                >
                  <path
                    d={`M0 ${-h}L${w} ${w * 0.5 - h}L0 ${w - h}L${-w} ${w * 0.5 - h}Z`}
                    className={styles.top}
                  />
                  <path
                    d={`M${-w} ${w * 0.5 - h}L0 ${w - h}V${w}L${-w} ${w * 0.5}Z`}
                    className={styles.left}
                  />
                  <path
                    d={`M${w} ${w * 0.5 - h}L0 ${w - h}V${w}L${w} ${w * 0.5}Z`}
                    className={styles.right}
                  />
                </g>
              </g>
            );
          }),
        )}
      </svg>
      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}