"use client";
import { useEffect, useRef } from "react";
import styles from "./GlacialRift.module.css";

// This file intentionally includes its renderer so the component is portable.
const vertexSource = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragmentSource = `#version 300 es
precision highp float;
uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_time;
uniform float u_grain;
uniform float u_intensity;
uniform float u_scale;
uniform float u_shape;
out vec4 fragColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float field(vec2 p) { return noise(p) * .58 + noise(p * 2.03) * .28 + noise(p * 4.11) * .14; }
void finish(vec3 color, vec2 uv) {
  color *= u_intensity;
  float grain = hash(gl_FragCoord.xy + mod(floor(u_time * 24.), 97.)) - .5;
  color += grain * u_grain * smoothstep(.0, .25, length(color));
  color *= 1. - .24 * dot(uv - .5, uv - .5);
  fragColor = vec4(clamp(color, 0., 1.), 1.);
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = (uv - .5) * vec2((u_resolution.x / u_resolution.y), 1.) / u_scale;
  p += u_pointer * vec2(.04, .018);
  float t = u_time * .18;
  float centre = .11 * sin(p.y * 5. + t * .27) + .04 * sin(p.y * 11. - t * .13);
  float gap = .035 + u_shape * .18 + .06 * pow(p.y + .5, 2.);
  float x = p.x - centre;
  float depth = exp(-abs(x) * 6.);
  vec3 color = mix(vec3(.008, .045, .070), vec3(.22, .57, .61), depth);
  float mist = field(vec2(p.x * 7. + t * .2, p.y * 5. - t * .3));
  color += vec3(.25, .57, .59) * depth * mist * .42;
  color += vec3(.44, .83, .81) * exp(-abs(x) * 24.) * (.35 + .4 * (p.y + .5));

  // Successive cut faces occlude the inner canyon. Each face has its own strata.
  for (int i = 0; i < 7; i++) {
    float layer = float(i);
    float side = x < 0. ? -1. : 1.;
    float edge = gap + layer * .076;
    edge += .022 * sin(p.y * (7. + layer * .4) + layer * 1.8 + side + t * .12);
    edge += .016 * (field(vec2(p.y * 15., layer * 5. + side)) - .5);
    float d = abs(x) - edge;
    float mask = smoothstep(-.002, .004, d);
    float rim = exp(-abs(d) * (62. - layer * 4.));
    float ledge = exp(-max(d, 0.) * 19.);
    float striation = .65 + .35 * noise(vec2(p.y * 120. + x * 18., layer * 7.));
    vec3 ice = mix(vec3(.08, .34, .43), vec3(.62, .90, .85), .5 + .5 * sin(layer * .7 + p.y * 2.));
    vec3 face = vec3(.007, .018, .032) + ice * ledge * (.20 - layer * .014) * striation;
    face += ice * rim * (.59 - layer * .05);
    color = mix(color, face, mask);
    color += ice * exp(-abs(d) * 100.) * .07;
  }
  color *= .72 + .28 * smoothstep(-.5, .4, p.y);
  finish(color, uv);
}
`;

const defaults = {
  speed: 0.65,
  grain: 0.045,
  mouseInfluence: 1,
  spread: 0.5,
  intensity: 1,
  scale: 1,
  paused: false,
};
const clamp = (value, min, max, fallback) =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

function createScene(canvas, root) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  let program = null,
    uniforms = {},
    options = defaults;
  let frame = 0,
    previous = 0,
    elapsed = 0,
    running = false;
  let width = 1,
    height = 1,
    quality = 1,
    slowFrames = 0;
  let pointerX = 0,
    pointerY = 0,
    targetX = 0,
    targetY = 0;
  let visible = false,
    sized = false,
    lost = false,
    destroyed = false;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const maxPixels = window.matchMedia("(pointer: coarse)").matches
    ? 650000
    : 1500000;

  function initialize() {
    const shaders = [];
    program = gl.createProgram();
    try {
      if (!program) throw new Error("Could not create the scene program.");
      for (const [type, source] of [
        [gl.VERTEX_SHADER, vertexSource],
        [gl.FRAGMENT_SHADER, fragmentSource],
      ]) {
        const shader = gl.createShader(type);
        if (!shader) throw new Error("Could not create a scene shader.");
        shaders.push(shader);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          throw new Error(
            gl.getShaderInfoLog(shader) || "Scene shader compilation failed.",
          );
        }
        gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(
          gl.getProgramInfoLog(program) || "Scene shader linking failed.",
        );
      }
      uniforms = Object.fromEntries(
        [
          "resolution",
          "pointer",
          "time",
          "shape",
          "grain",
          "intensity",
          "scale",
        ].map((name) => [name, gl.getUniformLocation(program, `u_${name}`)]),
      );
      gl.useProgram(program);
      return true;
    } catch {
      // Keep the CSS scene visible when WebGL cannot render.
      if (program) gl.deleteProgram(program);
      program = null;
      return false;
    } finally {
      shaders.forEach((shader) => {
        if (program) gl.detachShader(program, shader);
        gl.deleteShader(shader);
      });
    }
  }

  function draw() {
    if (destroyed || lost || !program || !sized) return;
    gl.uniform2f(uniforms.resolution, width, height);
    gl.uniform2f(
      uniforms.pointer,
      pointerX * options.mouseInfluence,
      pointerY * options.mouseInfluence,
    );
    gl.uniform1f(uniforms.time, elapsed);
    gl.uniform1f(uniforms.shape, options.spread);
    gl.uniform1f(uniforms.intensity, options.intensity);
    gl.uniform1f(uniforms.scale, options.scale);
    gl.uniform1f(uniforms.grain, options.grain);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.style.opacity = "1";
  }

  function stop() {
    running = false;
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
  }

  function sync() {
    stop();
    if (motion.matches || options.mouseInfluence === 0) {
      pointerX = pointerY = targetX = targetY = 0;
    }
    draw();
    running = Boolean(
      program &&
      !lost &&
      !destroyed &&
      sized &&
      visible &&
      !document.hidden &&
      !motion.matches &&
      !options.paused &&
      (options.speed > 0 || options.mouseInfluence > 0),
    );
    if (running) frame = requestAnimationFrame(tick);
  }

  function resize() {
    const rect = root.getBoundingClientRect();
    sized = rect.width > 0 && rect.height > 0;
    const ratio =
      Math.min(
        window.devicePixelRatio || 1,
        1.5,
        Math.sqrt(maxPixels / Math.max(1, rect.width * rect.height)),
      ) * quality;
    width = Math.max(1, Math.round(rect.width * ratio));
    height = Math.max(1, Math.round(rect.height * ratio));
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
    sync();
  }

  function tick(now) {
    if (!running || destroyed) return;
    const delta = previous ? Math.min(now - previous, 100) : 16.67;
    previous = now;
    elapsed += (delta / 1000) * options.speed;
    const ease = 1 - Math.pow(1 - 0.045, delta / 16.67);
    pointerX += (targetX - pointerX) * ease;
    pointerY += (targetY - pointerY) * ease;
    slowFrames = delta > 28 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 90 && quality > 0.64) {
      quality = Math.max(0.64, quality * 0.8);
      slowFrames = 0;
      resize();
      return;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  function onPointer(event) {
    if (event.pointerType !== "mouse" || !running) return;
    const rect = root.getBoundingClientRect();
    targetX = clamp(
      ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      -1,
      1,
      0,
    );
    targetY = clamp(
      -((event.clientY - rect.top) / rect.height - 0.5) * 2,
      -1,
      1,
      0,
    );
  }
  function resetPointer() {
    targetX = targetY = 0;
  }
  function onContextLost(event) {
    event.preventDefault();
    lost = true;
    stop();
    program = null;
    canvas.style.opacity = "0";
  }
  function onContextRestored() {
    if (destroyed) return;
    lost = false;
    if (initialize()) resize();
  }

  if (!initialize()) return null;
  const resizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  resizeObserver.observe(root);
  visibilityObserver.observe(root);
  root.addEventListener("pointermove", onPointer, { passive: true });
  root.addEventListener("pointerleave", resetPointer);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  resize();

  return {
    update(next) {
      options = {
        speed: clamp(next.speed, 0, 4, defaults.speed),
        grain: clamp(next.grain, 0, 0.2, defaults.grain),
        mouseInfluence: clamp(
          next.mouseInfluence,
          0,
          3,
          defaults.mouseInfluence,
        ),
        spread: clamp(next.spread, 0, 1, defaults.spread),
        intensity: clamp(next.intensity, 0.4, 2, defaults.intensity),
        scale: clamp(next.scale, 0.6, 1.6, defaults.scale),
        paused: Boolean(next.paused),
      };
      sync();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      root.removeEventListener("pointermove", onPointer);
      root.removeEventListener("pointerleave", resetPointer);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (program) gl.deleteProgram(program);
      canvas.style.opacity = "0";
    },
  };
}

export default function GlacialRift({
  speed = 0.65,
  grain = 0.045,
  mouseInfluence = 1,
  spread = 0.5,
  intensity = 1,
  scale = 1,
  overlayOpacity = 0.3,
  paused = false,
  minHeight = 420,
  children,
  className = "",
  style,
}) {
  const root = useRef(null);
  const canvas = useRef(null);
  const renderer = useRef(null);

  useEffect(() => {
    renderer.current = createScene(canvas.current, root.current);
    return () => {
      renderer.current?.destroy();
      renderer.current = null;
    };
  }, []);

  useEffect(() => {
    renderer.current?.update({
      speed,
      grain,
      mouseInfluence,
      spread,
      intensity,
      scale,
      paused,
    });
  }, [speed, grain, mouseInfluence, spread, intensity, scale, paused]);

  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      style={{
        minHeight,
        "--scene-overlay": clamp(overlayOpacity, 0, 1, 0.3),
        ...style,
      }}
    >
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true" />
      {children != null && <div className={styles.content}>{children}</div>}
    </div>
  );
}