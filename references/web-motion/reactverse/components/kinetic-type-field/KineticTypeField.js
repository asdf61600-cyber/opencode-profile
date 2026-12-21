"use client";

import { useRef, useEffect, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import styles from "./KineticTypeField.module.css";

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

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export default function KineticTypeField({
  text = "",
  className,
  colors = ["#0b0b12", "#e2e8f0", "#22d3ee"],
  intensity = 1,
  tilt = 1,
  parallax = 1,
  speed = 0.6,
  letterSpacing = 0.62,
  letterScale = 1,
  fontFamily = "Space Grotesk, system-ui, sans-serif",
  fontWeight = 700,
  fontSize = 170,
  minHeight = 240,
  mouseRef,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const letters = useMemo(() => {
    if (typeof text !== "string") return [];
    return text.split("");
  }, [text]);

  const palette = useMemo(() => {
    const safe = Array.isArray(colors) ? colors : [];
    return {
      base: safe[0] || "#0b0b12",
      primary: safe[1] || "#e2e8f0",
      accent: safe[2] || safe[1] || "#22d3ee",
    };
  }, [colors]);

  const motionScale = prefersReducedMotion ? 0.55 : 1;
  const resolvedIntensity = clamp(intensity, 0.3, 1.6);
  const resolvedTilt = (Number.isFinite(tilt) ? tilt : 1) * motionScale;
  const resolvedParallax =
    (Number.isFinite(parallax) ? parallax : 1) * motionScale;
  const resolvedSpeed = (Number.isFinite(speed) ? speed : 0.6) * motionScale;

  const rootStyle = useMemo(
    () => ({
      "--ktf-min-height":
        typeof minHeight === "number" ? `${minHeight}px` : minHeight,
      "--ktf-base": palette.base,
    }),
    [minHeight, palette],
  );

  return (
    <section
      className={`${styles.root} ${className || ""}`}
      style={rootStyle}
      aria-label={`${text} kinetic type field`}
    >
      <Canvas
        className={styles.canvas}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.6} />
        <LetterRow
          letters={letters}
          palette={palette}
          opacity={clamp(0.68 + resolvedIntensity * 0.18, 0.35, 1)}
          tilt={resolvedTilt}
          parallax={resolvedParallax}
          speed={resolvedSpeed}
          letterSpacing={letterSpacing}
          letterScale={letterScale}
          fontFamily={fontFamily}
          fontWeight={fontWeight}
          fontSize={fontSize}
          prefersReducedMotion={prefersReducedMotion}
          mouseRef={mouseRef}
        />
      </Canvas>
    </section>
  );
}

function LetterRow({
  letters,
  palette,
  opacity,
  tilt,
  parallax,
  speed,
  letterSpacing,
  letterScale,
  fontFamily,
  fontWeight,
  fontSize,
  prefersReducedMotion,
  mouseRef,
}) {
  const group = useRef(null);
  const pointerCurrent = useRef(new THREE.Vector2(0, 0));
  const pointerTarget = useRef(new THREE.Vector2(0, 0));
  const scaleRef = useRef(1);
  const { viewport } = useThree();

  const spacing = Number.isFinite(letterSpacing) ? letterSpacing : 0.62;
  const scale = Number.isFinite(letterScale) ? letterScale : 1;
  const totalWidth = useMemo(
    () => Math.max(letters.length - 1, 1) * spacing * scale,
    [letters.length, spacing, scale],
  );

  useEffect(() => {
    if (!group.current) return;
    const targetWidth = viewport.width * 0.9;
    const fitScale = Math.min(1, targetWidth / Math.max(totalWidth, 1));
    group.current.scale.set(fitScale, fitScale, 1);
    scaleRef.current = fitScale;
  }, [viewport.width, totalWidth]);

  useFrame((state, delta) => {
    const source = mouseRef?.current || state.mouse || { x: 0, y: 0 };
    pointerTarget.current.set(source.x || 0, source.y || 0);
    const smooth = prefersReducedMotion ? 6 : 10;
    pointerCurrent.current.lerp(
      pointerTarget.current,
      Math.min(1, delta * smooth),
    );
  });

  return (
    <group ref={group}>
      {letters.map((char, index) => (
        <Letter
          key={`${char}-${index}`}
          char={char}
          index={index}
          total={letters.length}
          pointerRef={pointerCurrent}
          scaleRef={scaleRef}
          palette={palette}
          opacity={opacity}
          tilt={tilt}
          parallax={parallax}
          speed={speed}
          letterSpacing={spacing}
          letterScale={scale}
          fontFamily={fontFamily}
          fontWeight={fontWeight}
          fontSize={fontSize}
        />
      ))}
    </group>
  );
}

function Letter({
  char,
  index,
  total,
  pointerRef,
  scaleRef,
  palette,
  opacity,
  tilt,
  parallax,
  speed,
  letterSpacing,
  letterScale,
  fontFamily,
  fontWeight,
  fontSize,
}) {
  const mesh = useRef(null);

  const baseX = (index - (total - 1) / 2) * letterSpacing * letterScale;
  const isSpace = char === " ";

  const canvas = useMemo(() => {
    if (typeof document === "undefined" || isSpace) return null;
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    if (!ctx) return null;

    ctx.clearRect(0, 0, c.width, c.height);
    const gradient = ctx.createLinearGradient(40, 40, 220, 210);
    gradient.addColorStop(0, palette.primary);
    gradient.addColorStop(1, palette.accent);

    ctx.fillStyle = gradient;
    ctx.shadowColor = palette.accent;
    ctx.shadowBlur = 18;
    const weight = fontWeight || 700;
    const size = Math.max(80, Number(fontSize) || 170) * letterScale;
    ctx.font = `${weight} ${Math.round(size)}px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(char, 128, 148);

    return c;
  }, [char, palette, isSpace, fontFamily, fontWeight, fontSize, letterScale]);

  useFrame(({ clock }) => {
    if (!mesh.current || isSpace) return;

    const t = clock.elapsedTime * speed;
    const pointer = pointerRef.current;
    const scale = scaleRef.current || 1;

    const strengthX = 4.8 * parallax * scale;
    const strengthY = 3.2 * parallax * scale;

    const dx = mesh.current.position.x - pointer.x * strengthX;
    const dy = mesh.current.position.y - pointer.y * strengthY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const repel = Math.exp(-dist * 1.7) * 1.1 * parallax;

    mesh.current.position.x = THREE.MathUtils.lerp(
      mesh.current.position.x,
      baseX + dx * repel,
      0.08,
    );

    mesh.current.position.y = THREE.MathUtils.lerp(
      mesh.current.position.y,
      Math.sin(t * 0.8 + index) * 0.08 * speed + dy * repel * 0.45,
      0.08,
    );

    mesh.current.rotation.z =
      Math.sin(t * 0.6 + index) * 0.06 * tilt + repel * 0.25 * tilt;
  });

  if (isSpace || !canvas) {
    return null;
  }

  return (
    <mesh ref={mesh} position={[baseX, 0, 0]}>
      <planeGeometry args={[0.58 * letterScale, 0.9 * letterScale]} />
      <meshBasicMaterial
        transparent
        opacity={opacity}
        toneMapped={false}
        depthWrite={false}
      >
        <canvasTexture attach="map" image={canvas} />
      </meshBasicMaterial>
    </mesh>
  );
}