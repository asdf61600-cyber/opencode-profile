"use client";
import { useEffect, useRef } from "react";
import styles from "./HelixField.module.css";
export default function HelixField({
  color = "#c7b5dd",
  secondaryColor = "#d3bc95",
  background = "#181923",
  strands = 34,
  speed = 0.5,
  paused = false,
  height = 420,
  children,
  className = "",
  style,
}) {
  const root = useRef(null),
    canvas = useRef(null);
  useEffect(() => {
    const el = root.current,
      node = canvas.current,
      ctx = node?.getContext("2d");
    if (!el || !ctx) return;
    let width = 0,
      size = 0,
      frame = 0,
      last = 0,
      phase = 0,
      active = true;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)"),
      n = Math.max(12, Math.min(70, Math.round(strands)));
    const draw = () => {
      ctx.clearRect(0, 0, width, size);
      const radius = Math.min(width * 0.3, 130),
        top = size * 0.1,
        span = size * 0.8,
        points = [];
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1),
          angle = t * Math.PI * 4 + phase,
          z = Math.cos(angle),
          x = Math.sin(angle) * radius,
          y = top + t * span;
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.08 + 0.15 * (1 - Math.abs(z));
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(width / 2 + x, y);
        ctx.lineTo(width / 2 - x, y);
        ctx.stroke();
        points.push(
          { x: width / 2 + x, y, z, color },
          { x: width / 2 - x, y, z: -z, color: secondaryColor },
        );
      }
      points
        .sort((a, b) => a.z - b.z)
        .forEach((p) => {
          ctx.globalAlpha = 0.3 + (p.z + 1) * 0.35;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2 + (p.z + 1) * 2.1, 0, Math.PI * 2);
          ctx.fill();
        });
      ctx.globalAlpha = 1;
    };
    const loop = (time) => {
      if (!active) return;
      if (last) phase += ((time - last) / 1000) * Math.max(0, speed);
      last = time;
      draw();
      frame = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      draw();
      if (!paused && !media.matches && !document.hidden)
        frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const rect = el.getBoundingClientRect();
      width = rect.width;
      size = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      node.width = Math.round(width * dpr);
      node.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sync();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      active = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [color, secondaryColor, strands, speed, paused]);
  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      style={{ height, background, ...style }}
    >
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}