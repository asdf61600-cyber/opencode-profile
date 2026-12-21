"use client";
import { useEffect, useRef } from "react";
import styles from "./DotField.module.css";
export default function DotField({
  color = "#77708d",
  activeColor = "#edbb98",
  background = "#131019",
  spacing = 22,
  dotSize = 1.4,
  radius = 150,
  strength = 28,
  speed = 0.6,
  minHeight = 340,
  className = "",
  style,
}) {
  const rootRef = useRef(null),
    canvasRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current,
      canvas = canvasRef.current,
      ctx = canvas?.getContext("2d");
    if (!ctx || !root) return;
    let frame = 0,
      width = 0,
      height = 0,
      visible = true;
    const pointer = { x: -10000, y: -10000 };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const gap = Math.max(
          12,
          Number(spacing) || 22,
          Math.sqrt((width * height) / 2400),
        ),
        r = Math.max(1, Number(radius) || 150),
        size = Math.max(0.5, Number(dotSize) || 1.4);
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const dx = x - pointer.x,
            dy = y - pointer.y,
            distance = Math.hypot(dx, dy),
            influence = Math.max(0, 1 - distance / r);
          const displacement = motion.matches
            ? 0
            : influence * influence * strength;
          const wave = motion.matches
            ? 0.5
            : (Math.sin(x * 0.013 + y * 0.009 + time * 0.001 * speed) + 1) / 2;
          ctx.globalAlpha = 0.25 + wave * 0.5 + influence * 0.25;
          ctx.fillStyle = influence > 0.05 ? activeColor : color;
          ctx.beginPath();
          ctx.arc(
            x + (dx / (distance || 1)) * displacement,
            y + (dy / (distance || 1)) * displacement,
            size * (1 + influence * 0.75),
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };
    const tick = (time) => {
      draw(time);
      if (visible && !motion.matches) frame = requestAnimationFrame(tick);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      if (visible) {
        draw(performance.now());
        if (!motion.matches) frame = requestAnimationFrame(tick);
      }
    };
    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      restart();
    };
    const move = (event) => {
      const rect = root.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      if (motion.matches) draw(0);
    };
    const leave = () => {
      pointer.x = -10000;
      pointer.y = -10000;
      if (motion.matches) draw(0);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      restart();
    });
    visibilityObserver.observe(root);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    motion.addEventListener("change", restart);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      motion.removeEventListener("change", restart);
    };
  }, [color, activeColor, spacing, dotSize, radius, strength, speed]);
  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className}`}
      style={{ background, minHeight, ...style }}
    >
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}