# Particle Vortex

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/particle-vortex
- **Source paths:** react `/ui-components/primitives/particle-vortex/ParticleVortex.js` · css `/ui-components/primitives/particle-vortex/ParticleVortex.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Fine particles trace a slowly turning spiral around your content.

Fine particles trace a slowly turning spiral around your content. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "color": "#bea6d8",
  "background": "#15111d",
  "count": 240,
  "speed": 40,
  "minHeight": 400,
  "children": "Drawn to the centre.",
  "style": {
    "fontSize": 34,
    "letterSpacing": "-.05em",
    "color": "#ebdff5"
  }
}
```

## Usage example

```jsx
import ParticleVortex from "./ParticleVortex";

export default function Example() {
  return (
    <ParticleVortex
      color="#bea6d8"
      background="#15111d"
      count={240}
      speed={40}
      minHeight={400}
      children="Drawn to the centre."
      style={{"fontSize":34,"letterSpacing":"-.05em","color":"#ebdff5"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#ccb6e3" | Particle colour. |
| background | string | no | "#15111d" | Background colour. |
| count | number | no | 180 | Particle count, clamped between 20 and 500. |
| speed | number | no | 40 | Revolution duration in seconds. |
| minHeight | number \| string | no | 400 | Minimum viewport height in pixels or a CSS length. |
| children | ReactNode | no | undefined | Optional content above the spiral. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
