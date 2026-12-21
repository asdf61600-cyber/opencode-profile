"use client";
import { useLayoutEffect, useRef, useState } from "react";
import styles from "./MarkerText.module.css";

export default function MarkerText({
  children,
  color = "#d8ad78",
  variant = "circle",
  strokeWidth = 3,
  duration = 700,
  active,
  defaultActive = true,
  className = "",
  style,
}) {
  const root = useRef(null);
  const [size, setSize] = useState({ width: 200, height: 70 });
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const shown = active ?? (defaultActive || hover || focus);
  const weight = Math.max(0.5, strokeWidth);

  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    let mounted = true;
    const measure = () => {
      if (!mounted || !node.isConnected) return;
      const width = node.clientWidth;
      const height = node.clientHeight;
      if (!width || !height) return;
      setSize((previous) =>
        previous.width === width && previous.height === height
          ? previous
          : { width, height },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => {
      mounted = false;
      observer.disconnect();
    };
  }, []);

  const { width, height } = size;
  const inset = weight / 2 + 3;
  const left = inset;
  const right = Math.max(left, width - inset);
  const top = inset;
  const bottom = Math.max(top, height - inset);
  const middle = height / 2;
  const bend = Math.min(height * 0.4, width * 0.18);
  const point = (x, y) => `${x.toFixed(2)} ${y.toFixed(2)}`;
  const path =
    variant === "underline"
      ? `M ${point(left, bottom - 1)} Q ${point(width * 0.48, bottom - 5)} ${point(right, bottom - 2)}`
      : `M ${point(width * 0.82, top + 1)}
       C ${point(width * 0.58, top - 2)} ${point(left + bend, top - 1)} ${point(left + bend * 0.3, top + bend * 0.4)}
       C ${point(left - 1, middle - bend * 0.4)} ${point(left, bottom - bend * 0.2)} ${point(left + bend, bottom - 1)}
       C ${point(width * 0.36, bottom + 1)} ${point(right - bend, bottom + 1)} ${point(right - bend * 0.3, bottom - bend * 0.4)}
       C ${point(right + 1, middle + bend * 0.2)} ${point(right, top + bend * 0.2)} ${point(right - bend, top + 1)}
       Q ${point(width * 0.86, top)} ${point(width * 0.79, top + 2)}`;

  return (
    <span
      ref={root}
      className={`${styles.root} ${className}`}
      tabIndex={active === undefined && !defaultActive ? 0 : undefined}
      data-active={shown}
      data-variant={variant}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={{ "--duration": `${Math.max(0, duration)}ms`, ...style }}
    >
      <span className={styles.text}>{children}</span>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d={path}
          pathLength="1"
          fill="none"
          stroke={color}
          strokeWidth={weight}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}