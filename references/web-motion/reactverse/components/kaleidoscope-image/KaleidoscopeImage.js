"use client";
import { useId } from "react";
import styles from "./KaleidoscopeImage.module.css";
export default function KaleidoscopeImage({
  src = "",
  alt = "",
  segments = 10,
  speed = 45,
  zoom = 1,
  paused = false,
  radius = 24,
  className = "",
  style,
}) {
  const id = `kaleidoscope-${useId().replace(/:/g, "")}`,
    n = Math.max(4, Math.min(20, Math.round(segments / 2) * 2)),
    angle = 360 / n,
    radians = (angle * Math.PI) / 180;
  const wedge = `M200 200L700 200L${(200 + 500 * Math.cos(radians)).toFixed(3)} ${(200 + 500 * Math.sin(radians)).toFixed(3)}Z`;
  return (
    <div
      className={`${styles.root} ${className}`}
      role="img"
      aria-label={alt || undefined}
      style={{
        borderRadius: radius,
        "--speed": `${Math.max(3, speed)}s`,
        ...style,
      }}
    >
      {src && (
        <svg viewBox="0 0 400 400" aria-hidden="true" data-paused={paused}>
          <defs>
            <clipPath id={id}>
              <path d={wedge} />
            </clipPath>
          </defs>
          <g className={styles.spin}>
            {Array.from({ length: n }, (_, i) => (
              <g key={i} transform={`rotate(${i * angle} 200 200)`}>
                <g clipPath={`url(#${id})`}>
                  <image
                    href={src}
                    x="-200"
                    y="-200"
                    width="800"
                    height="800"
                    preserveAspectRatio="xMidYMid slice"
                    transform={`translate(200 200) rotate(${i % 2 ? angle : 0}) scale(${Math.max(0.5, zoom)} ${i % 2 ? -Math.max(0.5, zoom) : Math.max(0.5, zoom)}) translate(-200 -200)`}
                  />
                </g>
              </g>
            ))}
          </g>
        </svg>
      )}
    </div>
  );
}