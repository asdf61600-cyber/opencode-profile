# Kinetic Type Field

- **Category:** Text Effects
- **Tags:** Text, Typography, Interactive, WebGL
- **Page:** https://reactverse.dev/components/kinetic-type-field
- **Source paths:** react `/ui-components/patterns/kinetic-type-field/KineticTypeField.js` · css `/ui-components/patterns/kinetic-type-field/KineticTypeField.module.css`
- **Dependencies:** @react-three/fiber, three
- **Added:** 2025-02-19 · **Updated:** 2026-09-09

> Letters that repel the pointer and drift back into place.

Kinetic Type Field turns a headline into a responsive ribbon of letters that drift and repel around your cursor. The typography stays readable while the motion adds a premium, kinetic feel. Use it for bold hero statements, manifesto lines, or brand taglines.

## Demo props

```json
{
  "text": "DESIGN IS A SYSTEM, NOT A STYLE",
  "colors": [
    "#0b0b12",
    "#e2e8f0",
    "#22d3ee"
  ],
  "intensity": 1,
  "tilt": 1,
  "parallax": 1,
  "speed": 0.6,
  "letterSpacing": 0.62,
  "letterScale": 1,
  "fontFamily": "Space Grotesk, system-ui, sans-serif",
  "fontWeight": 700,
  "fontSize": 170,
  "minHeight": 240
}
```

## Usage example

```jsx
import KineticTypeField from "./KineticTypeField";

export default function Example() {
  return (
    <KineticTypeField
      text="DESIGN IS A SYSTEM, NOT A STYLE"
      colors={["#0b0b12","#e2e8f0","#22d3ee"]}
      intensity={1}
      tilt={1}
      parallax={1}
      speed={0.6}
      letterSpacing={0.62}
      letterScale={1}
      fontFamily="Space Grotesk, system-ui, sans-serif"
      fontWeight={700}
      fontSize={170}
      minHeight={240}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Headline text rendered as kinetic letter planes. |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
| colors | string[] | no | ["#0b0b12", "#e2e8f0", "#22d3ee"] | Array of up to three colors used for the background and letter gradient. |
| intensity | number | no | 1 | Overall brightness of the letter textures. |
| tilt | number | no | 1 | How much the letters rotate as they repel from the cursor. |
| parallax | number | no | 1 | Strength of the cursor repulsion effect. |
| speed | number | no | 0.6 | Speed multiplier for the drifting motion. |
| letterSpacing | number | no | 0.62 | Horizontal spacing between letters, measured in scene units. |
| letterScale | number | no | 1 | Scale multiplier applied to each letter plane. |
| fontFamily | string | no | "Space Grotesk, system-ui, sans-serif" | Font family used to draw the letter textures. |
| fontWeight | number \| string | no | 700 | Font weight used in the canvas text rendering. |
| fontSize | number | no | 170 | Font size for the canvas-rendered letters. |
| minHeight | number \| string | no | 240 | Minimum height for the component container. Accepts a number (pixels) or any valid CSS height string. |
| mouseRef | React.MutableRefObject<{ x: number; y: number }> | no | undefined | Optional pointer ref for external cursor tracking, values in the range [-1, 1]. |
