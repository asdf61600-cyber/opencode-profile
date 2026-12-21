"use client";
import { useId } from "react";
import styles from "./CausticSurface.module.css";
export default function CausticSurface({
  color = "#8acde2",
  background = "#102b40",
  speed = 18,
  intensity = 0.6,
  scale = 90,
  paused = false,
  height = 420,
  children,
  className = "",
  style,
}) {
  const id = `caustic-${useId().replace(/:/g, "")}`;
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{
        height,
        background,
        "--color": color,
        "--speed": `${Math.max(1, speed)}s`,
        "--intensity": Math.max(0, Math.min(1, intensity)),
        "--scale": `${Math.max(30, scale)}px`,
        ...style,
      }}
    >
      <svg width="0" height="0" className={styles.defs} aria-hidden="true">
        <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".012 .022"
            numOctaves="2"
            seed="8"
          />
          <feDisplacementMap
            in="SourceGraphic"
            scale="38"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div
        className={styles.light}
        aria-hidden="true"
        data-paused={paused}
        style={{ filter: `url(#${id})` }}
      >
        <i />
        <i />
      </div>
      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}