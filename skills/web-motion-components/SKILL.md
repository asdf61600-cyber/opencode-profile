---
name: web-motion-components
description: Index of five vendored web-motion component libraries (React Bits, Reactverse, OriginKit, Aceternity UI, Magic UI) stored under ~/.config/opencode/references/web-motion. Use when building animated web UI or adapting web motion components into Remotion video: lookup, pick a component, copy its source, and convert it to frame-deterministic animation.
license: MIT (index only; each library keeps its own license)
---

# Web Motion Components Index

Five component libraries are archived locally. **Read this index first, then the library's own `INDEX.md` and `SOURCE.md` before copying code.**

## Locations

Base: `~/.config/opencode/references/web-motion/`

| Library | Path | Components | License | Notes |
|---|---|---|---:|---|
| React Bits | `react-bits/` | 223 | MIT + Commons Clause | WebGL-heavy (107); do not resell components |
| Reactverse | `reactverse/` | 140 | Custom Terms | No public repo; scraped 2026-12-08 |
| OriginKit | `originkit/` | 15 | Custom (non-open) | WebGL shaders; do not redistribute |
| Aceternity UI | `aceternity-ui/` | 15 | Custom (non-open) | Do not redistribute source |
| Magic UI | `magic-ui/` | 80 | MIT | shadcn registry |

Each folder has `SOURCE.md` (origin, license, date) and `INDEX.md` (component list and categories).

## How to use

1. Match the need to a library (see quick picks).
2. Read that library's `INDEX.md`; pick one component.
3. Copy its source into the project (never import from the archive).
4. If the target is a video (Remotion), apply the conversion rules below.
5. Verify visually: render a still or short clip.

## Quick picks

| Need | Component | Library |
|---|---|---|
| Flowing background | Silk / Aurora / Waves | React Bits |
| Soft color clouds | chroma-mesh | Reactverse |
| Liquid blob | lava-lamp | Reactverse |
| Rainy night reflection | rain-puddle | OriginKit |
| Raymarched tunnel | lattice-flight | OriginKit |
| Aurora gradient | aurora-background | Aceternity UI |
| SVG squiggle text | squiggly-text | Aceternity UI |
| Dot-matrix world map | dotted-map | Magic UI |
| Marquee | marquee | Magic UI |
| Gradient text | animated-gradient-text | Magic UI |

## Remotion conversion rules (mandatory)

Web motion components assume a live browser. Video renders frames out of order, so every frame must be a pure function of `frame + fps + props`.

| Web pattern | Replace with |
|---|---|
| `requestAnimationFrame` loop | `useCurrentFrame()` + `useVideoConfig()` |
| `Date.now()` / `performance.now()` | `frame / fps` |
| `Math.random()` | Seeded PRNG (e.g. mulberry32 with a fixed seed) |
| CSS `transition` / `@keyframes` | `interpolate()` / `spring()` |
| Pointer / scroll listeners | Props (`x`, `y`, `scroll`) |
| `setTimeout` / `setInterval` | Frame thresholds |
| `ResizeObserver` | Fixed composition width/height |
| WebGL rAF loop | Draw once per frame in `useEffect` keyed on `frame`; use `delayRender`/`continueRender` for texture loading |

WebGL notes: run headless Chrome with `--gl angle` (or `swiftshader` without a GPU). Heavy shaders can be slow without a real GPU.

## License discipline

- **React Bits** (Commons Clause): internal use fine; do not resell the components.
- **Reactverse / OriginKit / Aceternity UI** (custom terms): use in your own projects, keep attribution where required, **never publish their source**.
- **Magic UI** (MIT): free.

When a component ships in a deliverable, check the library's `SOURCE.md` first.