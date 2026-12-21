"use client";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./PaperPeel.module.css";

const SQRT2 = Math.SQRT2;

// Bend the sheet around a diagonal cylinder, then project its lifted surface.
function paperGeometry(width, height, progress, corner, radius) {
  const diagonal = (width + height) / SQRT2;
  const roll = Math.min(radius, Math.min(width, height) * 0.24);
  const bend =
    Math.min(roll, corner * 0.28) + Math.sin(Math.PI * progress) * roll * 0.65;
  const fold =
    (width + height - corner) / SQRT2 - progress * (diagonal + roll * 3);
  const start = Math.max(0, fold);
  const project = (s, t) => {
    const distance = Math.max(0, s - fold);
    const angle = Math.min(Math.PI, distance / bend);
    const along =
      fold + Math.sin(angle) * bend - Math.max(0, distance - Math.PI * bend);
    const lift = bend * (1 - Math.cos(angle));
    return [
      (along + t) / SQRT2 - lift * 0.18,
      (along - t) / SQRT2 - lift * 0.52,
    ];
  };
  const edge = (s) => [
    Math.max(-s, s - height * SQRT2),
    Math.min(s, width * SQRT2 - s),
  ];
  const points = (s) => edge(s).map((t) => project(s, t));
  const path = (points) =>
    `M${points.map((p) => p.map((n) => n.toFixed(2)).join(",")).join("L")}Z`;
  const bands = [],
    left = [],
    right = [];
  // Keep the curved portion finely sampled even when most of the sheet is flat.
  const stops = [start, diagonal];
  for (let i = 0; i <= 72; i++) {
    const s = fold + (i / 72) * Math.PI * bend;
    if (s > start && s < diagonal) stops.push(s);
  }
  for (const s of [(width * SQRT2) / 2, (height * SQRT2) / 2]) {
    if (s > start && s < diagonal) stops.push(s);
  }
  stops.sort((a, b) => a - b);
  stops.forEach((s) => {
    const pair = points(s);
    left.push(pair[0]);
    right.push(pair[1]);
  });
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i],
      b = stops[i + 1];
    const [a0, a1] = points(a),
      [b0, b1] = points(b);
    const theta = Math.min(Math.PI, ((a + b) / 2 - fold) / bend);
    bands.push({
      path: path([a0, a1, b1, b0]),
      shade: Math.sin(theta) * 0.32,
      highlight: Math.max(0, -Math.cos(theta)) * 0.18,
    });
  }
  // Clip the unmoved face against x + y = fold * sqrt(2).
  const boundary = fold * SQRT2;
  const rectangle = [
    [0, 0],
    [width, 0],
    [width, height],
    [0, height],
  ];
  const flat = [];
  rectangle.forEach((point, index) => {
    const next = rectangle[(index + 1) % 4],
      inside = point[0] + point[1] <= boundary,
      nextInside = next[0] + next[1] <= boundary;
    if (inside) flat.push(point);
    if (inside !== nextInside) {
      const t =
        (boundary - point[0] - point[1]) /
        (next[0] + next[1] - point[0] - point[1]);
      flat.push([
        point[0] + t * (next[0] - point[0]),
        point[1] + t * (next[1] - point[1]),
      ]);
    }
  });
  return {
    bands,
    shadow: path([...left, ...right.reverse()]),
    clip: flat.length
      ? `polygon(${flat.map((p) => `${p[0]}px ${p[1]}px`).join(",")})`
      : "polygon(0 0,0 0,0 0)",
  };
}

export default function PaperPeel({
  front,
  back,
  peeled,
  defaultPeeled = false,
  onPeel,
  frontBackground = "#ddd2be",
  backBackground = "#62536e",
  frontColor = "#302b28",
  backColor = "#f7f0ff",
  undersideColor = "#f3ead7",
  peelSize = 65,
  curlRadius = 55,
  duration = 1400,
  minHeight = 300,
  borderRadius = 16,
  frontLabel = "Peel",
  backLabel = "Return",
  className = "",
  style,
}) {
  const [internal, setInternal] = useState(defaultPeeled);
  const open = peeled ?? internal;
  const root = useRef(null),
    current = useRef(open ? 1 : 0);
  const [progress, setProgress] = useState(open ? 1 : 0);
  const [hovered, setHovered] = useState(false);
  const [bounds, setBounds] = useState({ width: 1, height: 1 });
  const shadowId = useId().replaceAll(":", "");
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    let active = true;
    const measure = () => {
      if (!active || !node.isConnected) return;
      const { width, height } = node.getBoundingClientRect();
      if (width > 0 && height > 0)
        setBounds((old) =>
          old.width === width && old.height === height
            ? old
            : { width, height },
        );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    const target = open ? 1 : hovered ? 0.045 : 0;
    const from = current.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const started = performance.now();
    let frame,
      active = true;
    const tick = (now) => {
      if (!active) return;
      const t = media.matches
        ? 1
        : Math.min(
            1,
            (now - started) /
              Math.max(100, duration * Math.max(0.22, Math.abs(target - from))),
          );
      const eased = t * t * (3 - 2 * t);
      current.current = from + (target - from) * eased;
      setProgress(current.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [open, hovered, duration]);
  const geometry = paperGeometry(
    bounds.width,
    bounds.height,
    progress,
    Math.max(24, Math.min(120, peelSize)),
    Math.max(12, curlRadius),
  );
  function toggle() {
    if (peeled === undefined) setInternal(!open);
    onPeel?.(!open);
  }
  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      data-open={open}
      style={{ minHeight, borderRadius, ...style }}
    >
      <div
        className={`${styles.face} ${styles.back}`}
        style={{ background: backBackground, color: backColor }}
        aria-hidden={!open}
        inert={!open}
      >
        {back}
      </div>
      <div
        className={`${styles.face} ${styles.front}`}
        style={{
          background: frontBackground,
          color: frontColor,
          clipPath:
            bounds.width <= 1
              ? open
                ? "polygon(0 0,0 0,0 0)"
                : undefined
              : geometry.clip,
        }}
        aria-hidden={open}
        inert={open}
      >
        {front}
      </div>
      <svg
        className={styles.curl}
        viewBox={`0 0 ${bounds.width} ${bounds.height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          visibility: bounds.width <= 1 || progress >= 1 ? "hidden" : "visible",
        }}
      >
        <defs>
          <filter id={shadowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <path
          d={geometry.shadow}
          fill="#100b08"
          opacity=".26"
          filter={`url(#${shadowId})`}
          transform="translate(6 12)"
        />
        {geometry.bands.map((band, index) => {
          const shaded = `color-mix(in srgb, ${undersideColor}, #342519 ${band.shade * 100}%)`;
          const fill = `color-mix(in srgb, ${shaded}, white ${band.highlight * 100}%)`;
          return (
            <path
              key={index}
              d={band.path}
              fill={fill}
              stroke={fill}
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
      <button
        type="button"
        className={styles.trigger}
        onClick={toggle}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-expanded={open}
        style={{ color: open ? backColor : frontColor }}
      >
        <span>{open ? backLabel : frontLabel}</span>
        <span aria-hidden="true">{open ? "↘" : "↖"}</span>
      </button>
    </div>
  );
}