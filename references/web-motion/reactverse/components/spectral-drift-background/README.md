# Spectral Drift Background

- **Category:** Backgrounds
- **Tags:** Backgrounds, Gradient, WebGL, Interactive
- **Page:** https://reactverse.dev/components/spectral-drift-background
- **Source paths:** react `/ui-components/patterns/spectral-drift-background/SpectralDriftBackground.js` · css `/ui-components/patterns/spectral-drift-background/SpectralDriftBackground.module.css`
- **Dependencies:** three, @react-three/fiber
- **Added:** 2025-02-18 · **Updated:** 2026-09-09

> Fluid ribbons of light with interactive distortion.

Spectral Drift Background creates smooth, layered color ribbons that drift and bend with your cursor. The background stays luminous without overpowering the foreground, giving you a premium atmospheric canvas. Use it for hero sections, launch highlights, and immersive product pages.

## Demo props

```json
{
  "colors": [
    "#020617",
    "#22d3ee",
    "#a855f7",
    "#4f46e5"
  ],
  "intensity": 1,
  "rotation": 45,
  "speed": 0.2,
  "autoRotate": 0,
  "scale": 1,
  "frequency": 1,
  "warpStrength": 1,
  "mouseInfluence": 1,
  "parallax": 0.5,
  "noise": 0.08,
  "minHeight": 360
}
```

## Usage example

```jsx
import SpectralDriftBackground from "./SpectralDriftBackground";

export default function Example() {
  return (
    <SpectralDriftBackground
      colors={["#020617","#22d3ee","#a855f7","#4f46e5"]}
      intensity={1}
      rotation={45}
      speed={0.2}
      autoRotate={0}
      scale={1}
      frequency={1}
      warpStrength={1}
      mouseInfluence={1}
      parallax={0.5}
      noise={0.08}
      minHeight={360}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
| mouseRef | React.MutableRefObject<{ x: number; y: number }> | no | undefined | Optional pointer ref for external cursor tracking, values in the range [-1, 1]. |
| colors | string[] | no | ["#020617", "#22d3ee", "#a855f7", "#4f46e5"] | Array of up to eight colors used to blend the flowing bands. |
| intensity | number | no | 1 | Overall brightness of the band colors. |
| rotation | number | no | 45 | Base rotation angle for the flow field in degrees. |
| speed | number | no | 0.2 | Speed multiplier for the drifting motion. |
| autoRotate | number | no | 0 | Additional automatic rotation speed in degrees per second. |
| scale | number | no | 1 | Zoom level for the bend pattern. |
| frequency | number | no | 1 | Frequency of the bend waves across the backdrop. |
| warpStrength | number | no | 1 | How strongly the bands warp and curl. |
| mouseInfluence | number | no | 1 | How much the cursor pulls the bands. |
| parallax | number | no | 0.5 | How much the field shifts with cursor movement. |
| noise | number | no | 0.08 | Amount of grain added to the backdrop. |
| minHeight | number \| string | no | 360 | Minimum height for the component container. Accepts a number (pixels) or any valid CSS height string. |
| transparent | boolean | no | true | Whether the background alpha is transparent. |
