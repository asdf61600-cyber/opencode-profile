"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree, extend } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import styles from "./NebulaTextHalo.module.css";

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

const NebulaFieldMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor1: new THREE.Color("#020617"),
    uColor2: new THREE.Color("#22d3ee"),
    uColor3: new THREE.Color("#e879f9"),
    uMouse: new THREE.Vector2(0, 0),
    uIntensity: 0.8,
  },
  `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,
  `
  varying vec2 vUv;

  uniform float uTime;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec2 uMouse;
  uniform float uIntensity;

  float hash(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p.x * p.y) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) +
      (c - a) * u.y * (1.0 - u.x) +
      (d - b) * u.x * u.y;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.4;

    vec2 p = uv * 2.0 - 1.0;
    vec2 m = uMouse;

    float swirl = sin(p.x * 6.0 + t * 4.0) * 0.3 +
                  cos(p.y * 8.0 - t * 2.5) * 0.3;
    p.x += swirl * (0.4 + uIntensity * 0.6);
    p.y += sin(p.x * 4.0 + t * 2.2) * 0.18;

    float r = length(p - m * 0.7);

    float band = smoothstep(0.8, 0.25, r);
    float inner = smoothstep(0.45, 0.0, r);
    float halo = smoothstep(0.7, 0.15, abs(r - 0.55 + m.y * 0.12));

    float grain = (noise(uv * 40.0 + vec2(t * 1.7, 0.0)) - 0.5) * 0.25;

    vec3 base = mix(uColor1, uColor2, inner);
    vec3 accent = mix(uColor2, uColor3, clamp(band + halo * 0.8, 0.0, 1.0));
    vec3 color = mix(base, accent, 0.55);

    float vignette = smoothstep(1.25, 0.45, length(p));
    color *= vignette;

    color += grain;

    gl_FragColor = vec4(color, 1.0);
  }
`,
);

extend({ NebulaFieldMaterial });

function NebulaField({ mouseRef, prefersReducedMotion, colors, intensity }) {
  const materialRef = useRef();
  const meshRef = useRef();
  const { viewport } = useThree();

  useEffect(() => {
    if (!meshRef.current) return;
    meshRef.current.scale.set(viewport.width, viewport.height, 1);
  }, [viewport.width, viewport.height]);

  useEffect(() => {
    if (!materialRef.current || !Array.isArray(colors)) return;
    const [c1, c2, c3] = colors;
    materialRef.current.uColor1.set(new THREE.Color(c1));
    materialRef.current.uColor2.set(new THREE.Color(c2 || c1));
    materialRef.current.uColor3.set(new THREE.Color(c3 || c2 || c1));
  }, [colors]);

  useFrame((state) => {
    if (!materialRef.current) return;
    const t = state.clock.getElapsedTime();
    materialRef.current.uTime = t;
    materialRef.current.uMouse.copy(mouseRef.current);
    const base = Number.isFinite(intensity) ? intensity : 0.8;
    materialRef.current.uIntensity = prefersReducedMotion ? base * 0.6 : base;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <nebulaFieldMaterial ref={materialRef} />
    </mesh>
  );
}

export default function NebulaTextHalo({
  text = "",
  textColor = "#f3efff",
  fontSize = "clamp(2rem, 5vw, 4.5rem)",
  accentText = "",
  className,
  colors = ["#020617", "#22d3ee", "#e879f9"],
  intensity = 0.8,
  tilt = 1,
  parallax = 1,
  minHeight = 260,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const rootRef = useRef(null);
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const [isActive, setIsActive] = useState(false);
  const [vars, setVars] = useState({});

  const handlePointerMove = useCallback(
    (event) => {
      const container = rootRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      const strengthTilt = Number.isFinite(tilt) ? tilt : 1;
      const strengthParallax = Number.isFinite(parallax) ? parallax : 1;

      const rotateX = ny * -26 * strengthTilt;
      const rotateY = nx * 30 * strengthTilt;
      const glowX = nx * 40 * strengthParallax;
      const glowY = ny * 40 * strengthParallax;

      setVars({
        "--nto-rotate-x": `${rotateX}deg`,
        "--nto-rotate-y": `${rotateY}deg`,
        "--nto-glow-x": `${glowX}px`,
        "--nto-glow-y": `${glowY}px`,
      });

      mouseRef.current.set(
        nx * 1.4 * strengthParallax,
        ny * 1.4 * strengthParallax,
      );
    },
    [tilt, parallax],
  );

  const handlePointerLeave = () => {
    setIsActive(false);
    setVars({});
    mouseRef.current.set(0, 0);
  };

  const handlePointerEnter = () => {
    setIsActive(true);
  };

  const handlePointerDown = () => {
    setIsActive(true);
  };

  const handlePointerUp = () => {
    setIsActive(false);
  };

  const rootStyle = {
    "--nto-min-height":
      typeof minHeight === "number" ? `${minHeight}px` : minHeight,
  };

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className || ""}`}
      style={rootStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={handlePointerEnter}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      data-active={isActive ? "true" : "false"}
      aria-label={`${text} interactive nebula headline`}
    >
      {!prefersReducedMotion && (
        <Canvas
          className={styles.canvas}
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <NebulaField
            mouseRef={mouseRef}
            prefersReducedMotion={prefersReducedMotion}
            colors={colors}
            intensity={intensity}
          />
        </Canvas>
      )}

      <div
        className={styles.htmlText}
        style={{
          ...vars,
          "--nto-text-color": textColor,
          "--nto-font-size": fontSize,
        }}
      >
        <span className={styles.htmlMain} data-text={text}>
          {text}
        </span>
        {accentText ? (
          <span className={styles.htmlAccent}>{accentText}</span>
        ) : null}
      </div>
    </div>
  );
}