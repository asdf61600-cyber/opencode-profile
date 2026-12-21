"use client";

import {
  useRef,
  useId,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import styles from "./GlassDockNav.module.css";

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

export default function GlassDockNav({
  items = [],
  activeId,
  onChange,
  colors = ["#020617", "#22d3ee"],
  intensity = 0.9,
  tilt = 1,
  minHeight = 120,
  className,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const rootRef = useRef(null);
  const filterId = `glass-${useId().replaceAll(":", "")}`;
  const dockRef = useRef(null);
  const itemRefs = useRef({});
  const [internalActiveId, setInternalActiveId] = useState(
    items[0]?.id ?? null,
  );
  const [vars, setVars] = useState({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [hasMeasured, setHasMeasured] = useState(false);

  const isControlled = typeof activeId === "string";
  const currentActiveId = isControlled ? activeId : internalActiveId;
  const palette = useMemo(
    () => ({
      base: colors[0] || "#020617",
      accent: colors[1] || "#22d3ee",
    }),
    [colors],
  );

  const updateIndicator = useCallback(() => {
    if (!dockRef.current || !currentActiveId) return;
    const activeEl = itemRefs.current[currentActiveId];
    if (!activeEl) return;
    const dockRect = dockRef.current.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    const left = activeRect.left - dockRect.left;
    const width = activeRect.width;
    setIndicator({ left, width });
    setHasMeasured(true);
  }, [currentActiveId]);

  useEffect(() => {
    updateIndicator();
  }, [updateIndicator, items.length]);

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
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;
      const nx = relX - 0.5;
      const ny = relY - 0.5;

      const baseTilt = Number.isFinite(tilt) ? tilt : 1;
      const strength = prefersReducedMotion ? baseTilt * 0.4 : baseTilt;

      const rotateX = ny * -10 * strength;
      const rotateY = nx * 14 * strength;

      setVars({
        "--gdn-rotate-x": `${rotateX}deg`,
        "--gdn-rotate-y": `${rotateY}deg`,
        "--gdn-mouse-x": `${relX * 100}%`,
        "--gdn-mouse-y": `${relY * 100}%`,
      });
    },
    [tilt, prefersReducedMotion],
  );

  const handlePointerLeave = () => {
    setVars({});
  };

  const handleItemClick = (id) => {
    if (!isControlled) {
      setInternalActiveId(id);
    }
    if (onChange) {
      onChange(id);
    }
  };

  const rootStyle = {
    "--gdn-min-height":
      typeof minHeight === "number" ? `${minHeight}px` : minHeight,
    "--gdn-bg": palette.base,
    "--gdn-accent": palette.accent,
    "--gdn-intensity": Number.isFinite(intensity) ? intensity : 0.9,
  };

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className || ""}`}
      style={rootStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Glass dock navigation"
    >
      <svg
        aria-hidden="true"
        focusable="false"
        style={{
          position: "absolute",
          width: 0,
          height: 0,
          pointerEvents: "none",
        }}
      >
        <filter
          id={filterId}
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          filterUnits="objectBoundingBox"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.01 0.01"
            numOctaves="1"
            seed="5"
            result="turbulence"
          />
          <feComponentTransfer in="turbulence" result="mapped">
            <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
            <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
            <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
          </feComponentTransfer>
          <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
          <feSpecularLighting
            in="softMap"
            surfaceScale="5"
            specularConstant="1"
            specularExponent="100"
            lightingColor="white"
            result="specLight"
          >
            <fePointLight x="-200" y="-200" z="300" />
          </feSpecularLighting>
          <feComposite
            in="specLight"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="1"
            k4="0"
            result="litImage"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softMap"
            scale="150"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div ref={dockRef} className={styles.dockShell} style={vars}>
        <div
          className={styles.glassEffect}
          style={{ filter: `url(#${filterId})` }}
        />
        <div className={styles.glassTint} />
        <div className={styles.glassShine} />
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
        <nav className={styles.dock} aria-label="Primary">
          {items.map((item) => {
            const isActive = item.id === currentActiveId;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  if (el) itemRefs.current[item.id] = el;
                }}
                type="button"
                className={
                  isActive ? `${styles.item} ${styles.itemActive}` : styles.item
                }
                aria-pressed={isActive}
                onClick={() => handleItemClick(item.id)}
              >
                <span className={styles.label}>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}