"use client";

import { useMemo, useRef, useState, useEffect, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Copy, Check, TerminalSquare } from "lucide-react";
import { Highlight, themes } from "prism-react-renderer";
import styles from "./HoloCodeCard.module.css";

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

function colorToRgb(color) {
  const parsed = new THREE.Color(color);
  return `${Math.round(parsed.r * 255)}, ${Math.round(
    parsed.g * 255,
  )}, ${Math.round(parsed.b * 255)}`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export default function HoloCodeCard({
  title = "",
  badgeLabel = "",
  subtitle = "",
  language = "tsx",
  code = "",
  highlightLine = 8,
  className,
  colors = ["#0a0b14", "#6ad4ff", "#f0b8ff"],
  intensity = 1,
  tilt = 1,
  parallax = 1,
  minHeight = 420,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);
  const [vars, setVars] = useState({});
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  const resolvedColors = useMemo(() => {
    const palette = Array.isArray(colors) ? colors : [];
    return {
      base: palette[0] || "#0a0b14",
      accent: palette[1] || "#6ad4ff",
      highlight: palette[2] || palette[1] || "#f0b8ff",
    };
  }, [colors]);

  const intensityValue = Number.isFinite(intensity) ? intensity : 1;
  const tiltValue = Number.isFinite(tilt) ? tilt : 1;
  const parallaxValue = Number.isFinite(parallax) ? parallax : 1;
  const motionScale = prefersReducedMotion ? 0.6 : 1;

  const rootStyle = useMemo(
    () => ({
      "--hcc-min-height":
        typeof minHeight === "number" ? `${minHeight}px` : minHeight,
      "--hcc-color-1": resolvedColors.base,
      "--hcc-color-2": resolvedColors.accent,
      "--hcc-color-3": resolvedColors.highlight,
      "--hcc-color-1-rgb": colorToRgb(resolvedColors.base),
      "--hcc-color-2-rgb": colorToRgb(resolvedColors.accent),
      "--hcc-color-3-rgb": colorToRgb(resolvedColors.highlight),
      "--hcc-glow": Math.min(0.55 + intensityValue * 0.2, 0.95),
    }),
    [minHeight, resolvedColors, intensityValue],
  );

  const handlePointerMove = useCallback(
    (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      pointerRef.current.x = clamp(nx * 2, -1, 1);
      pointerRef.current.y = clamp(ny * -2, -1, 1);

      const tiltStrength = tiltValue * motionScale;
      const parallaxStrength = parallaxValue * motionScale;

      const rotateX = ny * -10 * tiltStrength;
      const rotateY = nx * 14 * tiltStrength;
      const px = clamp(nx * 0.5 * parallaxStrength + 0.5, 0, 1) * 100;
      const py = clamp(-ny * 0.5 * parallaxStrength + 0.5, 0, 1) * 100;

      setVars({
        "--hcc-rx": `${rotateX}deg`,
        "--hcc-ry": `${rotateY}deg`,
        "--hcc-px": `${px}%`,
        "--hcc-py": `${py}%`,
      });
    },
    [tiltValue, parallaxValue, motionScale],
  );

  const handlePointerLeave = useCallback(() => {
    setIsActive(false);
    setVars({});
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }, []);

  const handlePointerEnter = useCallback(() => {
    setIsActive(true);
  }, []);

  const handleCopy = useCallback(async () => {
    if (typeof navigator === "undefined") return;
    if (!navigator.clipboard?.writeText) return;

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1100);
    } catch {}
  }, [code]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const trimmedCode = useMemo(() => {
    if (typeof code !== "string") return "";
    return code.trim();
  }, [code]);

  return (
    <section
      className={`${styles.root} ${className || ""}`}
      style={rootStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={handlePointerEnter}
      data-active={isActive ? "true" : "false"}
      aria-label={`${title} holographic code card`}
    >
      <div className={styles.card} style={vars}>
        <div className={styles.bg} aria-hidden="true">
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 1.6], fov: 50 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
          >
            <HoloPlane
              pointerRef={pointerRef}
              colors={resolvedColors}
              intensity={intensityValue}
              parallax={parallaxValue}
              tilt={tiltValue}
              prefersReducedMotion={prefersReducedMotion}
            />
          </Canvas>
        </div>

        <header className={styles.header}>
          <div className={styles.headerLeft}>
            {badgeLabel && (
              <span className={styles.badge}>
                <TerminalSquare size={16} aria-hidden="true" />
                <span>{badgeLabel}</span>
              </span>
            )}
            <div className={styles.texts}>
              <div className={styles.title}>{title}</div>
              <div className={styles.subtitle}>{subtitle}</div>
            </div>
          </div>

          <button type="button" className={styles.copyBtn} onClick={handleCopy}>
            {copied ? (
              <Check size={18} aria-hidden="true" />
            ) : (
              <Copy size={18} aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </header>

        <div className={styles.codeShell}>
          <CodeBlock
            code={trimmedCode}
            language={language}
            highlightLine={highlightLine}
          />
        </div>

        <div className={styles.vignette} aria-hidden="true" />
        <div className={styles.noise} aria-hidden="true" />
        <div className={styles.edgeGlow} aria-hidden="true" />
      </div>
    </section>
  );
}

function CodeBlock({ code, language, highlightLine }) {
  const targetLine = Number.isFinite(highlightLine) ? highlightLine : -1;
  const resolvedLanguage = (language || "tsx").toLowerCase();

  return (
    <Highlight code={code} language={resolvedLanguage} theme={themes.vsDark}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => {
        const { backgroundColor, ...restStyle } = style || {};
        return (
          <pre className={`${styles.code} ${className}`} style={restStyle}>
            {tokens.map((line, index) => {
              const lineNumber = index + 1;
              const isHot = lineNumber === targetLine;
              const lineProps = getLineProps({ line });
              return (
                <div
                  key={`line-${lineNumber}`}
                  {...lineProps}
                  className={`${styles.line} ${lineProps.className || ""} ${isHot ? styles.lineHot : ""}`.trim()}
                >
                  <span className={styles.ln}>{lineNumber}</span>
                  <span className={styles.lt}>
                    {line.map((token, tokenIndex) => (
                      <span
                        key={`token-${lineNumber}-${tokenIndex}`}
                        {...getTokenProps({ token })}
                      />
                    ))}
                  </span>
                </div>
              );
            })}
          </pre>
        );
      }}
    </Highlight>
  );
}

function HoloPlane({
  pointerRef,
  colors,
  intensity,
  parallax,
  tilt,
  prefersReducedMotion,
}) {
  const mesh = useRef(null);
  const { viewport } = useThree();

  const material = useMemo(() => {
    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uColor1: { value: new THREE.Color("#0a0b14") },
      uColor2: { value: new THREE.Color("#6ad4ff") },
      uColor3: { value: new THREE.Color("#f0b8ff") },
      uIntensity: { value: 1 },
    };

    const vert = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const frag = `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uPointer;
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      uniform vec3 uColor3;
      uniform float uIntensity;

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

      vec3 holo(vec2 uv, float t){
        float n1 = noise(uv*3.2 + t*0.05);
        float n2 = noise(uv*7.0 - t*0.08);
        float bands = sin((uv.x + n1*0.12 + t*0.05) * 12.0) * 0.5 + 0.5;
        float ripple = sin((uv.y + n2*0.10 - t*0.06) * 10.0) * 0.5 + 0.5;
        float mixv = smoothstep(0.1, 0.9, bands * 0.65 + ripple * 0.35);

        vec3 col = mix(uColor1, uColor2, mixv);
        col = mix(col, uColor3, smoothstep(0.55, 0.95, ripple));
        return col;
      }

      void main(){
        vec2 uv = vUv;

        vec2 p = uPointer;
        float d = distance(uv, p);
        float hotspot = exp(-d*d*18.0);

        vec3 col = holo(uv, uTime);

        float sweep = smoothstep(0.0, 0.8, 1.0 - distance(uv, p + vec2(0.10, -0.06)));
        sweep *= 0.35;

        float scan = sin((uv.y + uTime*0.15) * 260.0) * 0.5 + 0.5;
        scan = smoothstep(0.25, 0.85, scan) * 0.08;

        float edge = smoothstep(0.0, 0.35, uv.x) * smoothstep(0.0, 0.35, uv.y);
        edge *= smoothstep(0.0, 0.35, 1.0-uv.x) * smoothstep(0.0, 0.35, 1.0-uv.y);

        vec3 finalCol = col;
        finalCol += hotspot * 0.35;
        finalCol += sweep;
        finalCol += scan;

        finalCol *= mix(0.92, 1.0, edge);
        finalCol *= mix(0.7, 1.2, uIntensity);

        float alpha = 0.75 + hotspot*0.12;

        gl_FragColor = vec4(finalCol, alpha);
      }
    `;

    return new THREE.ShaderMaterial({
      uniforms,
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: false,
    });
  }, []);

  useEffect(() => {
    material.uniforms.uColor1.value.set(colors.base);
    material.uniforms.uColor2.value.set(colors.accent);
    material.uniforms.uColor3.value.set(colors.highlight);
  }, [material, colors]);

  useEffect(() => {
    if (mesh.current)
      mesh.current.material.uniforms.uIntensity.value = intensity;
  }, [material, intensity]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state) => {
    const motionScale = prefersReducedMotion ? 0.45 : 1;
    if (mesh.current)
      mesh.current.material.uniforms.uTime.value =
        state.clock.elapsedTime * motionScale;

    const pointer = pointerRef.current || { x: 0, y: 0 };
    const pointerX = clamp(pointer.x * parallax, -1, 1) * 0.5 + 0.5;
    const pointerY = clamp(pointer.y * parallax, -1, 1) * 0.5 + 0.5;

    if (!mesh.current) return;
    const uP = mesh.current.material.uniforms.uPointer.value;
    uP.x = THREE.MathUtils.lerp(uP.x, pointerX, 0.08);
    uP.y = THREE.MathUtils.lerp(uP.y, pointerY, 0.08);

    const m = mesh.current;
    if (m) {
      const tiltStrength = (Number.isFinite(tilt) ? tilt : 1) * motionScale;
      m.rotation.x = THREE.MathUtils.lerp(
        m.rotation.x,
        pointer.y * 0.08 * tiltStrength,
        0.05,
      );
      m.rotation.y = THREE.MathUtils.lerp(
        m.rotation.y,
        pointer.x * 0.1 * tiltStrength,
        0.05,
      );
    }
  });

  useEffect(() => {
    if (!mesh.current) return;
    const scale = 1.15;
    mesh.current.scale.set(viewport.width * scale, viewport.height * scale, 1);
  }, [viewport.width, viewport.height]);

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}