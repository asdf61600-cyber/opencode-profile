"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import styles from "./MagneticGrid.module.css";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function toVec3Color(color) {
  if (Array.isArray(color)) return new THREE.Vector3(color[0], color[1], color[2]);
  const parsed = new THREE.Color(color);
  return new THREE.Vector3(parsed.r, parsed.g, parsed.b);
}

export default function MagneticGrid({
  className,
  minHeight = 420,
  gridScale = 1,
  distortion = 0.75,
  glow = 0.65,
  nodes = true,
  vignette = true,
  colorA = "#7CF7FF",
  colorB = "#FF6BDE",
  bg = "#080A10",
  mouseRef,
  onClick,
}) {
  const hostRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const prefersReducedMotion = usePrefersReducedMotion();

  const rootStyle = useMemo(
    () => ({
      "--mg-min-height":
        typeof minHeight === "number" ? `${minHeight}px` : minHeight,
      "--mg-bg": bg,
    }),
    [minHeight, bg]
  );

  const motionScale = prefersReducedMotion ? 0.55 : 1;
  const resolvedDistortion = clamp01(distortion) * motionScale;
  const resolvedGlow = clamp01(glow) * (prefersReducedMotion ? 0.8 : 1);

  const handlePointerMove = useCallback((event) => {
    const rect = hostRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pointerRef.current = { x: clamp01(x), y: clamp01(y) };
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerRef.current = { x: 0.5, y: 0.5 };
  }, []);

  return (
    <section
      ref={hostRef}
      className={className ? `${styles.root} ${className}` : styles.root}
      style={rootStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      aria-label="Magnetic grid background"
    >
      <div className={styles.webgl} aria-hidden="true">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 1], fov: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <GridPlane
            pointerRef={pointerRef}
            mouseRef={mouseRef}
            gridScale={gridScale}
            distortion={resolvedDistortion}
            glow={resolvedGlow}
            nodes={!!nodes}
            vignette={!!vignette}
            colorA={colorA}
            colorB={colorB}
            bg={bg}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Canvas>
      </div>

      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.noise} aria-hidden="true" />
    </section>
  );
}

function GridPlane({
  pointerRef,
  mouseRef,
  gridScale,
  distortion,
  glow,
  nodes,
  vignette,
  colorA,
  colorB,
  bg,
  prefersReducedMotion,
}) {
  const materialRef = useRef(null);

  const paletteA = useMemo(() => toVec3Color(colorA), [colorA]);
  const paletteB = useMemo(() => toVec3Color(colorB), [colorB]);
  const bgCol = useMemo(() => toVec3Color(bg), [bg]);

  const material = useMemo(() => {
    const uniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uGridScale: { value: Math.max(0.25, gridScale) },
      uDistort: { value: distortion },
      uGlow: { value: glow },
      uNodes: { value: nodes ? 1.0 : 0.0 },
      uVignette: { value: vignette ? 1.0 : 0.0 },
      uA: { value: paletteA },
      uB: { value: paletteB },
      uBg: { value: bgCol },
    };

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      precision highp float;

      varying vec2 vUv;

      uniform float uTime;
      uniform vec2 uRes;
      uniform vec2 uPointer;
      uniform float uGridScale;
      uniform float uDistort;
      uniform float uGlow;
      uniform float uNodes;
      uniform float uVignette;

      uniform vec3 uA;
      uniform vec3 uB;
      uniform vec3 uBg;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 34.345);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        vec2 u = f*f*(3.0-2.0*f);
        return mix(a, b, u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
      }

      vec2 flow(vec2 uv, float t) {
        float n1 = noise(uv*2.0 + vec2(t*0.04, -t*0.03));
        float n2 = noise(uv*4.0 + vec2(-t*0.05, t*0.02));
        float a = (n1*0.65 + n2*0.35) * 6.28318;
        return vec2(cos(a), sin(a));
      }

      float gridLineDist(vec2 g) {
        vec2 f = fract(g) - 0.5;
        return min(abs(f.x), abs(f.y));
      }

      float nodeIntensity(vec2 g) {
        vec2 f = abs(fract(g) - 0.5);
        float d = length(f);
        return 1.0 - smoothstep(0.03, 0.12, d);
      }

      void main() {
        vec2 uv = vUv;
        vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
        vec2 uva = (uv - 0.5) * aspect + 0.5;

        vec2 p = uPointer;
        vec2 pa = (p - 0.5) * aspect + 0.5;

        vec2 d = uva - pa;
        float dist = length(d) + 1e-5;

        float field = exp(-dist * 5.0) * uDistort;

        vec2 radial = normalize(d);
        vec2 tang = vec2(-radial.y, radial.x);
        float swirl = (noise(uva*3.0 + uTime*0.10) - 0.5) * 0.9;

        vec2 disp = (tang * swirl + radial * -0.35) * field;

        vec2 f = flow(uva, uTime);
        disp += f * (0.012 * uDistort);

        vec2 duv = uva + disp;

        vec2 g = duv * (10.0 * uGridScale);

        float dl = gridLineDist(g);
        float aa = fwidth(dl) * 1.25;

        float line = 1.0 - smoothstep(0.020, 0.020 + aa, dl);
        float glowLine = 1.0 - smoothstep(0.070, 0.070 + aa*2.0, dl);

        float grad = clamp(duv.x*0.55 + duv.y*0.45, 0.0, 1.0);
        vec3 gridCol = mix(uA, uB, grad);

        float node = 0.0;
        if (uNodes > 0.5) {
          float n = nodeIntensity(g);
          float shimmer = 0.55 + 0.45*sin(uTime*1.2 + (floor(g.x)+floor(g.y))*0.35);
          node = n * shimmer * 0.55;
        }

        vec3 col = uBg;
        col += gridCol * line * (0.62 + field*0.35);
        col += gridCol * glowLine * (0.22 * uGlow);
        col += gridCol * node * (0.55 * uGlow);

        float hotspot = exp(-dist*dist*28.0) * 0.20 * uGlow;
        col += vec3(1.0) * hotspot;

        if (uVignette > 0.5) {
          vec2 q = uv - 0.5;
          float v = smoothstep(0.55, 0.10, dot(q, q));
          col *= mix(0.80, 1.0, v);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    return new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: false,
      depthWrite: false,
    });
  }, [gridScale, distortion, glow, nodes, vignette, paletteA, paletteB, bgCol]);

  useEffect(() => {
    materialRef.current = material;
    return () => material.dispose();
  }, [material]);

  useFrame(({ clock, size }) => {
    const m = materialRef.current;
    if (!m) return;

    const timeScale = prefersReducedMotion ? 0.35 : 1;
    m.uniforms.uTime.value = clock.elapsedTime * timeScale;
    m.uniforms.uRes.value.set(size.width, size.height);

    let px = pointerRef.current.x;
    let py = pointerRef.current.y;

    if (mouseRef?.current) {
      px = mouseRef.current.x * 0.5 + 0.5;
      py = 0.5 - mouseRef.current.y * 0.5;
    }

    px = clamp01(px);
    py = clamp01(py);

    const uP = m.uniforms.uPointer.value;
    uP.x = THREE.MathUtils.lerp(uP.x, px, 0.12);
    uP.y = THREE.MathUtils.lerp(uP.y, 1.0 - py, 0.12);

    m.uniforms.uGridScale.value = Math.max(0.25, gridScale);
    m.uniforms.uDistort.value = distortion;
    m.uniforms.uGlow.value = glow;
    m.uniforms.uNodes.value = nodes ? 1.0 : 0.0;
    m.uniforms.uVignette.value = vignette ? 1.0 : 0.0;
    m.uniforms.uA.value.copy(paletteA);
    m.uniforms.uB.value.copy(paletteB);
    m.uniforms.uBg.value.copy(bgCol);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}