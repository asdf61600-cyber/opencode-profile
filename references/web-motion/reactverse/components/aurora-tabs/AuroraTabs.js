"use client";

import { useRef, useState, useCallback, useEffect, useMemo } from "react";
import styles from "./AuroraTabs.module.css";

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

export default function AuroraTabs({
  tabs = [],
  activeId,
  onChange,
  colors = ["#020617", "#22d3ee", "#a855f7"],
  intensity = 0.9,
  tilt = 1,
  minHeight = 96,
  className,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const tabRefs = useRef({});
  const [internalActiveId, setInternalActiveId] = useState(tabs[0]?.id ?? null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [vars, setVars] = useState({});
  const [hasMeasured, setHasMeasured] = useState(false);

  const isControlled = typeof activeId === "string";
  const currentActiveId = useMemo(
    () =>
      isControlled
        ? activeId
        : tabs.some((tab) => tab.id === internalActiveId)
          ? internalActiveId
          : tabs[0]?.id,
    [isControlled, activeId, internalActiveId, tabs],
  );

  const palette = useMemo(() => {
    const bg = colors[0] || "#020617";
    const accent = colors[1] || "#22d3ee";
    const glow = colors[2] || colors[1] || "#a855f7";
    return { bg, accent, glow };
  }, [colors]);

  const updateIndicator = useCallback(() => {
    if (!listRef.current || !currentActiveId) return;
    const activeEl = tabRefs.current[currentActiveId];
    if (!activeEl) return;

    const listRect = listRef.current.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    const left = activeRect.left - listRect.left;
    const width = activeRect.width;
    setIndicator({ left, width });
    setHasMeasured(true);
  }, [currentActiveId]);

  useEffect(() => {
    updateIndicator();
  }, [updateIndicator, tabs.length]);

  useEffect(() => {
    const handle = () => updateIndicator();
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, [updateIndicator]);

  const handlePointerMove = useCallback(
    (event) => {
      const root = rootRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      const baseTilt = Number.isFinite(tilt) ? tilt : 1;
      const strength = prefersReducedMotion ? baseTilt * 0.4 : baseTilt;

      const rotateX = ny * -10 * strength;
      const rotateY = nx * 16 * strength;

      const hoverShift = prefersReducedMotion ? 0.2 : 0.35;
      const glowX = nx * hoverShift;

      setVars({
        "--at-rotate-x": `${rotateX}deg`,
        "--at-rotate-y": `${rotateY}deg`,
        "--at-glow-x": `${glowX * 100}%`,
      });
    },
    [tilt, prefersReducedMotion],
  );

  const handlePointerLeave = () => {
    setVars({});
  };

  const handleTabClick = (id) => {
    if (!isControlled) {
      setInternalActiveId(id);
    }
    if (onChange) {
      onChange(id);
    }
  };

  const rootStyle = {
    "--at-min-height":
      typeof minHeight === "number" ? `${minHeight}px` : minHeight,
    "--at-color-bg": palette.bg,
    "--at-color-accent": palette.accent,
    "--at-color-glow": palette.glow,
    "--at-intensity": Number.isFinite(intensity) ? intensity : 0.9,
  };

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className || ""}`}
      style={rootStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Aurora tabs"
    >
      <div className={styles.shell} style={vars}>
        <div className={styles.aurora} />
        <div className={styles.bar}>
          <div ref={listRef} className={styles.tabList} role="tablist">
            {hasMeasured && indicator.width > 0 && (
              <div
                className={styles.indicator}
                style={{
                  width: `${indicator.width}px`,
                  transform: `translateX(${indicator.left}px)`,
                }}
                aria-hidden="true"
              />
            )}
            {tabs.map((tab) => {
              const isActive = tab.id === currentActiveId;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    if (el) tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  aria-controls={tab.panelId}
                  onKeyDown={(event) => {
                    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
                    if (!keys.includes(event.key)) return;
                    event.preventDefault();
                    const current = tabs.findIndex(
                      (item) => item.id === tab.id,
                    );
                    const next =
                      event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? tabs.length - 1
                          : (current +
                              (event.key === "ArrowRight" ? 1 : -1) +
                              tabs.length) %
                            tabs.length;
                    handleTabClick(tabs[next].id);
                    tabRefs.current[tabs[next].id]?.focus();
                  }}
                  className={
                    isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab
                  }
                  onClick={() => handleTabClick(tab.id)}
                >
                  <span className={styles.tabLabel}>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}