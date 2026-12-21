"use client";
import { useEffect, useRef } from "react";
import styles from "./LuminousRidges.module.css";

// Adapted from the procedural hero at callumeddisford.co.uk.
// A fullscreen triangle draws the original ridges, digital mist and grain.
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
uniform float u_scroll;
uniform float u_grain;
out vec4 fragColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
}
float field(vec2 p) { return noise(p) * .58 + noise(p * 2.03) * .28 + noise(p * 4.11) * .14; }
float character(vec2 uv, float seed) {
  vec2 local = fract(uv);
  vec2 pixel = floor(local * vec2(5., 7.)) - 1.;
  if (pixel.x < 0. || pixel.x > 2. || pixel.y < 0. || pixel.y > 4.) return 0.;
  float choice = floor(seed * 6.);
  float bits = 31599.;
  if (choice < 1.) bits = 31727.;
  else if (choice < 2.) bits = 29871.;
  else if (choice < 3.) bits = 9362.;
  else if (choice < 4.) bits = 1488.;
  else if (choice < 5.) bits = 21845.;
  float on = mod(floor(bits / exp2(pixel.x + pixel.y * 3.)), 2.);
  vec2 dotPosition = fract(local * vec2(5., 7.)) - .5;
  return on * (1. - smoothstep(.24, .48, length(dotPosition)));
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 pointer = u_pointer * vec2(.034, .017);
  float t = u_time * .22;
  float x = (uv.x - .5) * min(aspect, 2.) * 1.18 + pointer.x;
  float y = uv.y + pointer.y + u_scroll * .09;

  // The sky stays pale above the ridge, leaving a dark valley behind the copy.
  vec3 rose = vec3(.91, .43, .57);
  vec3 violet = vec3(.47, .40, .73);
  vec3 cream = vec3(.93, .88, .81);
  vec3 amber = vec3(.90, .42, .23);
  float cloud = field(vec2(x * 2.8 + t * .14, y * 4.2 - t * .08));
  vec3 color = mix(violet * .54, cream, smoothstep(.57, .92, y));
  color = mix(color, rose, exp(-pow((y - .64) * 5., 2.)) * .43);
  color += cloud * .12;
  color += cream * exp(-pow(x * 1.45, 2.) - pow((y - .80) * 5., 2.)) * .35;

  // Independently moving layers give the terrain depth and a slow breathing motion.
  for (int i = 0; i < 4; i++) {
    float layer = float(i);
    float xx = x + sin(t * .23 + layer) * .025 + pointer.x * layer * .42;
    float ridge;
    if (i == 0) ridge = .50 + .145 * cos(xx * 2.7 + .15 * sin(t * .5));
    else if (i == 1) ridge = .39 + .12 * cos(xx * 2.5 - .8 + t * .08);
    else if (i == 2) ridge = .25 + .09 * sin(xx * 2.4 + 1.1 + t * .11);
    else ridge = .16 + .145 * xx * xx + .025 * sin(xx * 4. + t * .30);
    ridge += .013 * sin(xx * 7. + t * .5 + layer * 2.);
    ridge += .01 * (field(vec2(xx * 6. + layer * 8., t * .25)) - .5);
    ridge -= u_scroll * layer * .035;
    float d = y - ridge;
    float rim = exp(-abs(d) * (29. + layer * 6.));
    float halo = exp(-abs(d) * 12.);
    float mask = 1. - smoothstep(-.003, .005, d);
    vec3 tint = mix(violet, rose, clamp(.5 + xx * .5 + sin(t * .3 + layer) * .2, 0., 1.));
    tint = mix(tint, amber, smoothstep(.3, 1.15, abs(xx)) * .5);
    vec3 terrain = vec3(.004, .003, .008) + tint * rim * (.71 - layer * .08);
    terrain += tint * halo * .045;
    color += tint * exp(-abs(d) * 34.) * .16 * (1. - mask);
    color = mix(color, terrain, mask);
  }

  // A sparse field of dot-matrix characters follows the haze, rather than rain.
  vec2 grid = vec2(86. * max(aspect / 1.77, .62), 46.);
  vec2 glyphUV = vec2(uv.x + .012 * sin(uv.y * 6. + t * .3), uv.y + t * .005) * grid;
  vec2 cell = floor(glyphUV);
  float seed = hash(cell + floor(t * .22));
  float glyph = character(glyphUV, seed);
  float mist = smoothstep(.46, .74, y) * smoothstep(.12, .65, seed);
  float shimmer = .7 + .3 * sin(t + hash(cell) * 6.28);
  color += vec3(glyph * mist * shimmer * .23);
  float grain = hash(gl_FragCoord.xy + mod(floor(u_time * 24.), 97.)) - .5;
  color += grain * u_grain * smoothstep(.01, .35, length(color));
  color *= 1. - .22 * pow(abs(uv.x - .5) * 2., 2.);
  color *= smoothstep(0., .10, uv.y);
  fragColor = vec4(clamp(color, 0., 1.), 1.);
}`;

const defaults = {
  speed: 1,
  grain: 0.06,
  mouseInfluence: 1,
  scrollProgress: 0,
  paused: false,
};
const clamp = (value, min, max, fallback) =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

function createLandscape(canvas, root) {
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
      if (!program) throw new Error("Could not create the landscape program.");
      for (const [type, source] of [
        [gl.VERTEX_SHADER, vertexSource],
        [gl.FRAGMENT_SHADER, fragmentSource],
      ]) {
        const shader = gl.createShader(type);
        if (!shader) throw new Error("Could not create a landscape shader.");
        shaders.push(shader);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          throw new Error(
            gl.getShaderInfoLog(shader) ||
              "Landscape shader compilation failed.",
          );
        }
        gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(
          gl.getProgramInfoLog(program) || "Landscape shader linking failed.",
        );
      }
      uniforms = Object.fromEntries(
        ["resolution", "pointer", "time", "scroll", "grain"].map((name) => [
          name,
          gl.getUniformLocation(program, `u_${name}`),
        ]),
      );
      gl.useProgram(program);
      return true;
    } catch {
      // Keep the CSS landscape visible when WebGL cannot render.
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
    gl.uniform1f(uniforms.scroll, motion.matches ? 0 : options.scrollProgress);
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
        scrollProgress: clamp(
          next.scrollProgress,
          0,
          1,
          defaults.scrollProgress,
        ),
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

export default function LuminousRidges({
  speed = 1,
  grain = 0.06,
  mouseInfluence = 1,
  scrollProgress = 0,
  overlayOpacity = 1,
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
    renderer.current = createLandscape(canvas.current, root.current);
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
      scrollProgress,
      paused,
    });
  }, [speed, grain, mouseInfluence, scrollProgress, paused]);

  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      style={{
        minHeight,
        "--ridge-overlay": clamp(overlayOpacity, 0, 1, 1),
        ...style,
      }}
    >
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true" />
      {children != null && <div className={styles.content}>{children}</div>}
    </div>
  );
}