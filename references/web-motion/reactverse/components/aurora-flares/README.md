# Aurora Flares

- **Category:** Backgrounds
- **Tags:** Backgrounds, Aurora, Gradient, WebGL
- **Page:** https://reactverse.dev/components/aurora-flares
- **Source paths:** react `/ui-components/patterns/color-bends-background/ColorBendsBackground.js` · css `/ui-components/patterns/color-bends-background/ColorBendsBackground.module.css`
- **Dependencies:** three, @react-three/fiber, @react-three/drei
- **Added:** 2025-01-06 · **Updated:** 2026-09-09

> Flowing bands of colour that follow the pointer.

Aurora Flares is an animated, shader-driven backdrop inspired by aurora flares and orbiting light bands. It gives you a dark canvas with smooth, cinematic color arcs that react subtly to pointer movement.

## Demo props

```json
{
  "colors": [
    "#ff5c7a",
    "#8a5cff",
    "#00ffd1"
  ],
  "rotation": 30,
  "speed": 0.3,
  "scale": 1.2,
  "frequency": 1.4,
  "warpStrength": 1.2,
  "mouseInfluence": 0.45,
  "noise": 0.08
}
```

## Usage example

```jsx
import AuroraFlaresBackground from "./AuroraFlaresBackground";

export default function Example() {
  return (
    <AuroraFlaresBackground
      colors={["#ff5c7a","#8a5cff","#00ffd1"]}
      rotation={30}
      speed={0.3}
      scale={1.2}
      frequency={1.4}
      warpStrength={1.2}
      mouseInfluence={0.45}
      noise={0.08}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
| mouseRef | string | no | undefined | Mouse Ref. |
| colors | string[] | no | ["#ff5c7a", "#8a5cff", "#00ffd1"] | Array of up to three hex color strings used to paint the main bands and halos. |
| rotation | number | no | 30 | Rotation of the color bands in degrees, relative to the horizontal axis. |
| speed | number | no | 0.3 | Overall animation speed multiplier used when advancing the shader time. |
| scale | number | no | 1.2 | Uniform scale factor applied to the internal UV coordinates to zoom the effect in or out. |
| frequency | number | no | 1.4 | Controls how tightly the color bands curve; higher values create more frequent bends. |
| warpStrength | number | no | 1.2 | Amplitude of the band warping used to create the flowing aurora shape. |
| mouseInfluence | number | no | 0.45 | How strongly pointer movement influences the flow of the background when a mouse ref is wired up. |
| noise | number | no | 0.08 | Strength of the subtle film grain applied on top of the colors. |
| minHeight | number | no | 360 | Min Height. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
