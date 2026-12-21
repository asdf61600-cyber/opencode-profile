"use client";

import { useRef, useState, useMemo, useEffect, useCallback } from "react";
import styles from "./FluxToastStack.module.css";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setReduced(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return reduced;
}

const EMPTY_ITEMS = [];

export default function FluxToastStack({
  items = EMPTY_ITEMS,
  onDismiss,
  colors = ["#020617", "#38bdf8", "#a855f7"],
  intensity = 0.9,
  tilt = 1,
  parallax = 1,
  stackGap = 18,
  expandedGap = 110,
  stackDepth = 28,
  minHeight = 420,
  className,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const rootRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const resolvedItems = useMemo(() => {
    if (Array.isArray(items)) return items;
    return EMPTY_ITEMS;
  }, [items]);

  const [statusById, setStatusById] = useState({});
  const timers = useRef(new Map());
  const toastItems = resolvedItems
    .filter((item) => statusById[item.id] !== "closed")
    .map((item) => ({ ...item, status: statusById[item.id] || "open" }));
  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.clear();
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const frame = window.requestAnimationFrame(() => setIsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const palette = useMemo(() => {
    const base = colors[0] || "#020617";
    const accent = colors[1] || "#38bdf8";
    const highlight = colors[2] || colors[1] || "#a855f7";
    return { base, accent, highlight };
  }, [colors]);

  const handlePointerMove = useCallback(
    (event) => {
      const root = rootRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const nx = x - 0.5;
      const ny = y - 0.5;

      const baseTilt = Number.isFinite(tilt) ? tilt : 1;
      const baseParallax = Number.isFinite(parallax) ? parallax : 1;
      const tiltStrength = prefersReducedMotion ? baseTilt * 0.5 : baseTilt;
      const parallaxStrength = prefersReducedMotion
        ? baseParallax * 0.55
        : baseParallax;

      const rotateX = ny * -10 * tiltStrength;
      const rotateY = nx * 12 * tiltStrength;
      const shiftX = nx * 14 * parallaxStrength;
      const shiftY = ny * 10 * parallaxStrength;

      root.style.setProperty("--fts-tilt-x", `${rotateX}deg`);
      root.style.setProperty("--fts-tilt-y", `${rotateY}deg`);
      root.style.setProperty("--fts-shift-x", `${shiftX}px`);
      root.style.setProperty("--fts-shift-y", `${shiftY}px`);
      root.style.setProperty("--fts-glow-x", `${x * 100}%`);
      root.style.setProperty("--fts-glow-y", `${y * 100}%`);
    },
    [tilt, parallax, prefersReducedMotion],
  );

  const handlePointerLeave = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    root.style.setProperty("--fts-tilt-x", "0deg");
    root.style.setProperty("--fts-tilt-y", "0deg");
    root.style.setProperty("--fts-shift-x", "0px");
    root.style.setProperty("--fts-shift-y", "0px");
    root.style.setProperty("--fts-glow-x", "50%");
    root.style.setProperty("--fts-glow-y", "50%");
  }, []);

  const handleDismiss = useCallback(
    (id) => {
      const closeDuration = prefersReducedMotion ? 180 : 420;
      if (timers.current.has(id)) return;
      setStatusById((prev) => ({ ...prev, [id]: "closing" }));
      const timer = window.setTimeout(() => {
        timers.current.delete(id);
        setStatusById((prev) => ({ ...prev, [id]: "closed" }));
        onDismiss?.(id);
      }, closeDuration);
      timers.current.set(id, timer);
    },
    [onDismiss, prefersReducedMotion],
  );

  const safeIntensity = Number.isFinite(intensity) ? intensity : 0.9;
  const adjustedIntensity = prefersReducedMotion
    ? safeIntensity * 0.75
    : safeIntensity;
  const safeGap = Number.isFinite(stackGap) ? stackGap : 18;
  const safeExpandedGap = Number.isFinite(expandedGap) ? expandedGap : 110;
  const safeDepth = Number.isFinite(stackDepth) ? stackDepth : 28;
  const toastCount = Math.max(toastItems.length, 1);
  const activeGap = isExpanded ? safeExpandedGap : safeGap;
  const maxGap = activeGap;
  const stackHeight = 140 + (toastCount - 1) * maxGap;
  const scaleStep = isExpanded ? 0.02 : 0.04;
  const opacityStep = isExpanded ? 0.08 : 0.16;

  const rootStyle = {
    "--fts-min-height":
      typeof minHeight === "number" ? `${minHeight}px` : minHeight,
    "--fts-color-base": palette.base,
    "--fts-color-accent": palette.accent,
    "--fts-color-highlight": palette.highlight,
    "--fts-intensity": adjustedIntensity,
    "--fts-stack-height": `${stackHeight}px`,
  };

  if (toastItems.length === 0) return null;

  return (
    <section
      ref={rootRef}
      className={`${styles.root} ${className || ""}`}
      style={rootStyle}
      data-expanded={isExpanded ? "true" : "false"}
      data-ready={isReady ? "true" : "false"}
      onPointerMove={handlePointerMove}
      onPointerLeave={(event) => {
        handlePointerLeave(event);
        setIsExpanded(false);
      }}
      onPointerEnter={() => setIsExpanded(true)}
      onFocus={() => setIsExpanded(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setIsExpanded(false);
      }}
      aria-label="Flux toast stack"
    >
      <div className={styles.stack} aria-live="polite">
        <div className={styles.stackInner}>
          {toastItems.map((toast, index) => {
            const isActive = index === 0;
            const offset = index * activeGap;
            const depth = index * safeDepth * -1;
            const scale = 1 - index * scaleStep;
            const opacity = 1 - index * opacityStep;
            const style = {
              "--fts-offset": `${offset}px`,
              "--fts-offset-enter": `${offset + 22}px`,
              "--fts-depth-offset": `${depth}px`,
              "--fts-scale": scale,
              "--fts-opacity": opacity,
              animationDelay: `${index * 70}ms`,
            };
            const toastClassName =
              toast.status === "closing"
                ? `${styles.toast} ${styles.toastClosing}`
                : styles.toast;
            return (
              <article
                key={toast.id}
                className={toastClassName}
                data-variant={toast.variant || "info"}
                data-active={isActive ? "true" : "false"}
                style={style}
              >
                <span className={styles.toastGlow} aria-hidden="true" />
                <span className={styles.toastParticle} aria-hidden="true" />
                <div className={styles.toastBody}>
                  <div className={styles.toastHeader}>
                    <span className={styles.toastTitle}>{toast.title}</span>
                    <span className={styles.toastTime}>{toast.time}</span>
                  </div>
                  <p className={styles.toastMessage}>{toast.message}</p>
                </div>
                <button
                  type="button"
                  className={styles.toastClose}
                  onClick={() => handleDismiss(toast.id)}
                  aria-label="Dismiss notification"
                >
                  <span aria-hidden="true">x</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}