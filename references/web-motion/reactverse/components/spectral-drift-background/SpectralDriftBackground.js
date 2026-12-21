"use client";

/* eslint-disable react-hooks/immutability -- Three.js uniform objects belong to the external renderer and must be updated in effects and animation frames. */

import { useRef, useEffect, useMemo, useState, useCallback } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import styles from "./SpectralDriftBackground.module.css";

const MAX_COLORS = 8;

const fragmentShader = `
#define MAX_COLORS ${MAX_COLORS}
precision highp float;

uniform vec2 uCanvas;
uniform float uTime;
uniform float uSpeed;
uniform vec2 uRot;
uniform int uColorCount;
uniform vec3 uColors[MAX_COLORS];
uniform int uTransparent;
uniform float uScale;
uniform float uFrequency;
uniform float uWarpStrength;
uniform vec2 uPointer;
uniform float uMouseInfluence;
uniform float uParallax;
uniform float uNoise;
uniform float uIntensity;

varying vec2 vUv;

float hash(vec2 p){
  p = fract(p*vec2(123.34, 345.45));
  p += dot(p, p+34.345);
  return fract(p.x*p.y);
}

float noise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f*f*(3.0-2.0*f);
  return mix(a, b, u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
}

void main() {
  float t = uTime * uSpeed;
  vec2 p = vUv * 2.0 - 1.0;
  p += uPointer * uParallax * 0.1;
  vec2 rp = vec2(p.x * uRot.x - p.y * uRot.y, p.x * uRot.y + p.y * uRot.x);
  vec2 q = vec2(rp.x * (uCanvas.x / uCanvas.y), rp.y);
  q /= max(uScale, 0.0001);
  q /= 0.5 + 0.2 * dot(q, q);
  q += 0.2 * cos(t) - 7.56;
  vec2 toward = (uPointer - rp);
  q += toward * uMouseInfluence * 0.2;

  vec3 col = vec3(0.0);
  float a = 1.0;

  if (uColorCount > 0) {
    vec2 s = q;
    vec3 sumCol = vec3(0.0);
    float cover = 0.0;
    for (int i = 0; i < MAX_COLORS; ++i) {
      if (i >= uColorCount) break;
      s -= 0.01;
      vec2 r = sin(1.5 * (s.yx * uFrequency) + 2.0 * cos(s * uFrequency));
      float m0 = length(r + sin(5.0 * r.y * uFrequency - 3.0 * t + float(i)) / 4.0);
      float kBelow = clamp(uWarpStrength, 0.0, 1.0);
      float kMix = pow(kBelow, 0.3);
      float gain = 1.0 + max(uWarpStrength - 1.0, 0.0);
      vec2 disp = (r - s) * kBelow;
      vec2 warped = s + disp * gain;
      float m1 = length(warped + sin(5.0 * warped.y * uFrequency - 3.0 * t + float(i)) / 4.0);
      float m = mix(m0, m1, kMix);
      float w = 1.0 - exp(-6.0 / exp(6.0 * m));
      sumCol += uColors[i] * w;
      cover = max(cover, w);
    }
    col = clamp(sumCol, 0.0, 1.0);
    a = uTransparent > 0 ? cover : 1.0;
  } else {
    vec2 s = q;
    for (int k = 0; k < 3; ++k) {
      s -= 0.01;
      vec2 r = sin(1.5 * (s.yx * uFrequency) + 2.0 * cos(s * uFrequency));
      float m0 = length(r + sin(5.0 * r.y * uFrequency - 3.0 * t + float(k)) / 4.0);
      float kBelow = clamp(uWarpStrength, 0.0, 1.0);
      float kMix = pow(kBelow, 0.3);
      float gain = 1.0 + max(uWarpStrength - 1.0, 0.0);
      vec2 disp = (r - s) * kBelow;
      vec2 warped = s + disp * gain;
      float m1 = length(warped + sin(5.0 * warped.y * uFrequency - 3.0 * t + float(k)) / 4.0);
      float m = mix(m0, m1, kMix);
      col[k] = 1.0 - exp(-6.0 / exp(6.0 * m));
    }
    a = uTransparent > 0 ? max(max(col.r, col.g), col.b) : 1.0;
  }

  if (uNoise > 0.0001) {
    float n = fract(sin(dot(gl_FragCoord.xy + vec2(uTime), vec2(12.9898, 78.233))) * 43758.5453123);
    col += (n - 0.5) * uNoise;
    col = clamp(col, 0.0, 1.0);
  }

  vec3 rgb = (uTransparent > 0) ? col * a : col;
  rgb *= uIntensity;
  rgb = clamp(rgb, 0.0, 1.0);
  gl_FragColor = vec4(rgb, a);
}
`;

const vertexShader = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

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

function BendsPlane({
  pointerRef,
  mouseRef,
  prefersReducedMotion,
  colors,
  rotation,
  autoRotate,
  speed,
  scale,
  frequency,
  warpStrength,
  mouseInfluence,
  parallax,
  noise,
  intensity,
  transparent,
}) {
  const meshRef = useRef(null);
  const materialRef = useRef(null);
  const pointerCurrent = useRef(new THREE.Vector2(0, 0));
  const pointerTarget = useRef(new THREE.Vector2(0, 0));
  const { viewport, size } = useThree();

  const uniforms = useMemo(() => {
    const colorArray = Array.from(
      { length: MAX_COLORS },
      () => new THREE.Vector3(0, 0, 0),
    );

    return {
      uCanvas: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uSpeed: { value: speed },
      uRot: { value: new THREE.Vector2(1, 0) },
      uColorCount: { value: 0 },
      uColors: { value: colorArray },
      uTransparent: { value: transparent ? 1 : 0 },
      uScale: { value: scale },
      uFrequency: { value: frequency },
      uWarpStrength: { value: warpStrength },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uMouseInfluence: { value: mouseInfluence },
      uParallax: { value: parallax },
      uNoise: { value: noise },
      uIntensity: { value: intensity },
    };
  }, [
    speed,
    transparent,
    scale,
    frequency,
    warpStrength,
    mouseInfluence,
    parallax,
    noise,
    intensity,
  ]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      premultipliedAlpha: true,
    });
  }, [uniforms]);

  useEffect(() => {
    materialRef.current = material;
    return () => {
      material.dispose();
    };
  }, [material]);

  useEffect(() => {
    if (!meshRef.current) return;
    meshRef.current.scale.set(viewport.width, viewport.height, 1);
  }, [viewport.width, viewport.height]);

  useEffect(() => {
    uniforms.uCanvas.value.set(size.width || 1, size.height || 1);
  }, [size.width, size.height, uniforms]);

  useEffect(() => {
    const activeUniforms = materialRef.current?.uniforms;
    if (!activeUniforms) return;
    activeUniforms.uSpeed.value = speed;
    activeUniforms.uScale.value = scale;
    activeUniforms.uFrequency.value = frequency;
    activeUniforms.uWarpStrength.value = warpStrength;
    activeUniforms.uMouseInfluence.value = mouseInfluence;
    activeUniforms.uParallax.value = parallax;
    activeUniforms.uNoise.value = noise;
    activeUniforms.uTransparent.value = transparent ? 1 : 0;
    activeUniforms.uIntensity.value = intensity;

    const toVec3 = (hex) => {
      const safe = String(hex || "")
        .replace("#", "")
        .trim();
      const raw =
        safe.length === 3
          ? [safe[0] + safe[0], safe[1] + safe[1], safe[2] + safe[2]]
          : [safe.slice(0, 2), safe.slice(2, 4), safe.slice(4, 6)];
      const values = raw.map((value) => parseInt(value || "00", 16));
      return new THREE.Vector3(
        (values[0] || 0) / 255,
        (values[1] || 0) / 255,
        (values[2] || 0) / 255,
      );
    };

    const palette = (Array.isArray(colors) ? colors : [])
      .filter(Boolean)
      .slice(0, MAX_COLORS)
      .map(toVec3);

    for (let i = 0; i < MAX_COLORS; i += 1) {
      const vec = uniforms.uColors.value[i];
      if (palette[i]) vec.copy(palette[i]);
      else vec.set(0, 0, 0);
    }
    uniforms.uColorCount.value = palette.length;
  }, [
    colors,
    speed,
    scale,
    frequency,
    warpStrength,
    mouseInfluence,
    parallax,
    noise,
    transparent,
    intensity,
    uniforms,
  ]);

  useFrame((state, delta) => {
    const materialInstance = materialRef.current;
    if (!materialInstance) return;

    const timeScale = prefersReducedMotion ? 0.45 : 1;
    materialInstance.uniforms.uTime.value = state.clock.elapsedTime * timeScale;

    const rotationDeg = rotation + autoRotate * state.clock.elapsedTime;
    const rad = (rotationDeg * Math.PI) / 180;
    materialInstance.uniforms.uRot.value.set(Math.cos(rad), Math.sin(rad));

    const source = mouseRef?.current || pointerRef?.current || { x: 0, y: 0 };
    pointerTarget.current.set(source.x || 0, source.y || 0);

    const amt = Math.min(1, delta * 8);
    pointerCurrent.current.lerp(pointerTarget.current, amt);
    materialInstance.uniforms.uPointer.value.copy(pointerCurrent.current);
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

export default function SpectralDriftBackground({
  className,
  mouseRef,
  colors = ["#020617", "#22d3ee", "#a855f7", "#4f46e5"],
  intensity = 1,
  rotation = 45,
  speed = 0.2,
  autoRotate = 0,
  scale = 1,
  frequency = 1,
  warpStrength = 1,
  mouseInfluence = 1,
  parallax = 0.5,
  noise = 0.08,
  minHeight = 360,
  transparent = true,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const rootRef = useRef(null);
  const localPointer = useRef(new THREE.Vector2(0, 0));
  const motionScale = prefersReducedMotion ? 0.6 : 1;
  const resolvedParallax =
    (Number.isFinite(parallax) ? parallax : 1) * motionScale;

  const handlePointerMove = useCallback((event) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    localPointer.current.set(nx * 2, ny * -2);

    localPointer.current.set(nx * 2, ny * -2);
  }, []);

  const handlePointerLeave = useCallback(() => {
    localPointer.current.set(0, 0);
  }, []);

  const rootStyle = useMemo(
    () => ({
      "--cbb-min-height":
        typeof minHeight === "number" ? `${minHeight}px` : minHeight,
    }),
    [minHeight],
  );

  return (
    <section
      ref={rootRef}
      className={`${styles.root} ${className || ""}`}
      style={rootStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Spectral drift background"
    >
      <Canvas
        className={styles.canvas}
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <BendsPlane
          pointerRef={localPointer}
          mouseRef={mouseRef}
          prefersReducedMotion={prefersReducedMotion}
          colors={colors}
          rotation={rotation}
          autoRotate={autoRotate * motionScale}
          speed={speed * motionScale}
          scale={scale}
          frequency={frequency}
          warpStrength={warpStrength * motionScale}
          mouseInfluence={mouseInfluence * motionScale}
          parallax={resolvedParallax}
          noise={noise}
          intensity={intensity}
          transparent={transparent}
        />
      </Canvas>
    </section>
  );
}