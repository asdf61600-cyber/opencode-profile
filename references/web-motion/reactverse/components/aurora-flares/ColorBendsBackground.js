"use client";

import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree, extend } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import styles from "./ColorBendsBackground.module.css";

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

const ColorBendsMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor1: new THREE.Color("#ff5c7a"),
    uColor2: new THREE.Color("#8a5cff"),
    uColor3: new THREE.Color("#00ffd1"),
    uRotation: (30 * Math.PI) / 180,
    uScale: 1.2,
    uFrequency: 1.4,
    uWarpStrength: 1.2,
    uMouse: new THREE.Vector2(0, 0),
    uMouseInfluence: 0.45,
    uNoise: 0.08,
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
  uniform float uRotation;
  uniform float uScale;
  uniform float uFrequency;
  uniform float uWarpStrength;
  uniform vec2 uMouse;
  uniform float uMouseInfluence;
  uniform float uNoise;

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

    uv -= 0.5;
    float c = cos(uRotation);
    float s = sin(uRotation);
    mat2 rot = mat2(c, -s, s, c);
    uv = rot * uv * uScale;

    vec2 mouseOffset = uMouse * uMouseInfluence * 0.3;
    uv += mouseOffset;

    float t = uTime * 0.3;
    float bend =
      sin(uv.x * uFrequency + t * 1.4) * uWarpStrength * 0.55 +
      sin(uv.x * (uFrequency * 1.9) - t * 1.1) * uWarpStrength * 0.35;

    float bandCenter = bend * 0.6;

    float dist = abs(uv.y - bandCenter);
    float width = 0.32;
    float glow = smoothstep(width, 0.0, dist);

    float halo1 = smoothstep(width * 1.6, width * 0.3, dist);
    float halo2 = smoothstep(width * 2.3, width * 0.9, dist);

    float xMix1 = smoothstep(-0.8, 0.2, uv.x);
    float xMix2 = smoothstep(0.0, 0.8, uv.x);
    vec3 base = mix(uColor1, uColor2, xMix1);
    vec3 bandColor = mix(base, uColor3, xMix2);

    float intensity = glow * 1.2 + halo1 * 0.4 + halo2 * 0.15;

    float grain = (noise(uv * 10.0 + vec2(t * 0.5)) - 0.5) * uNoise;

    vec3 color = bandColor * intensity;
    color += grain;

    float baseIntensity = 0.18;
    float alpha = clamp(intensity * 0.9 + baseIntensity * 0.5, 0.0, 1.0);
    color *= (intensity + baseIntensity);

    gl_FragColor = vec4(color, alpha);
  }
`,
);

extend({ ColorBendsMaterial });

function AuroraPlane({
  mouseRef,
  prefersReducedMotion,
  colors,
  rotation,
  scale,
  frequency,
  warpStrength,
  mouseInfluence,
  noise,
  speed,
}) {
  const materialRef = useRef();
  const meshRef = useRef();
  const internalMouse = useRef(new THREE.Vector2(0, 0));
  const velocity = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  useEffect(() => {
    if (!materialRef.current) return;
    const [c1, c2, c3] = colors;
    materialRef.current.uColor1.set(c1);
    materialRef.current.uColor2.set(c2 || c1);
    materialRef.current.uColor3.set(c3 || c2 || c1);
    materialRef.current.uRotation = (rotation * Math.PI) / 180;
    materialRef.current.uScale = scale;
    materialRef.current.uFrequency = frequency;
    materialRef.current.uWarpStrength = warpStrength;
    materialRef.current.uMouseInfluence = mouseInfluence;
    materialRef.current.uNoise = noise;
  }, [colors, rotation, scale, frequency, warpStrength, mouseInfluence, noise]);

  useEffect(() => {
    if (!meshRef.current) return;
    meshRef.current.scale.set(viewport.width, viewport.height, 1);
  }, [viewport.width, viewport.height]);

  useFrame((state) => {
    if (!materialRef.current || prefersReducedMotion) return;
    const t = state.clock.getElapsedTime();
    materialRef.current.uTime = t * speed;
    const mx = mouseRef?.current?.x || 0;
    const my = mouseRef?.current?.y || 0;

    const target = new THREE.Vector2(mx, my).multiplyScalar(0.6);
    const v = velocity.current;
    const im = internalMouse.current;

    v.x += (target.x - im.x) * 0.06;
    v.y += (target.y - im.y) * 0.06;

    v.multiplyScalar(0.94);

    im.add(v);

    im.x = THREE.MathUtils.clamp(im.x, -1.0, 1.0);
    im.y = THREE.MathUtils.clamp(im.y, -1.0, 1.0);

    materialRef.current.uMouse.copy(im);
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <colorBendsMaterial ref={materialRef} />
    </mesh>
  );
}

export default function ColorBendsBackground({
  className,
  mouseRef,
  colors = ["#ff5c7a", "#8a5cff", "#00ffd1"],
  rotation = 30,
  speed = 0.3,
  scale = 1.2,
  frequency = 1.4,
  warpStrength = 1.2,
  mouseInfluence = 0.45,
  noise = 0.08,
  minHeight = 360,
  style,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const internalPointer = useRef({ x: 0, y: 0 });
  const rootStyle = {
    minHeight,
    background: `linear-gradient(${rotation}deg, ${colors[0] || "#ff5c7a"}, ${colors[1] || "#8a5cff"}, ${colors[2] || "#00ffd1"})`,
    ...style,
  };

  if (prefersReducedMotion) {
    return (
      <div
        className={`${styles.root} ${className || ""}`}
        style={rootStyle}
        onPointerMove={(event) => {
          const r = event.currentTarget.getBoundingClientRect();
          internalPointer.current = {
            x: ((event.clientX - r.left) / r.width) * 2 - 1,
            y: 1 - ((event.clientY - r.top) / r.height) * 2,
          };
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`${styles.root} ${className || ""}`}
      style={rootStyle}
      onPointerMove={(event) => {
        const r = event.currentTarget.getBoundingClientRect();
        internalPointer.current = {
          x: ((event.clientX - r.left) / r.width) * 2 - 1,
          y: 1 - ((event.clientY - r.top) / r.height) * 2,
        };
      }}
      aria-hidden="true"
    >
      <Canvas
        className={styles.canvas}
        resize={{ offsetSize: true }}
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#020617"]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 4, 4]} intensity={0.6} color="#f97316" />
        <pointLight position={[-4, -3, 2]} intensity={0.7} color="#22d3ee" />
        <AuroraPlane
          mouseRef={mouseRef || internalPointer}
          prefersReducedMotion={prefersReducedMotion}
          colors={colors}
          rotation={rotation}
          scale={scale}
          frequency={frequency}
          warpStrength={warpStrength}
          mouseInfluence={mouseInfluence}
          noise={noise}
          speed={speed}
        />
      </Canvas>
    </div>
  );
}