# Light Beams

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/light-beams
- **Source paths:** react `/ui-components/primitives/light-beams/LightBeams.js` · css `/ui-components/primitives/light-beams/LightBeams.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Soft shafts of light drift across a dark, atmospheric field.

Soft shafts of light drift across a dark, atmospheric field. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "color": "#b5cbe0",
  "background": "#101820",
  "speed": 14,
  "intensity": 0.65,
  "angle": -20,
  "minHeight": 400,
  "children": "Make room for light.",
  "style": {
    "fontSize": 34,
    "letterSpacing": "-.05em",
    "color": "#edf1f6"
  }
}
```

## Usage example

```jsx
import LightBeams from "./LightBeams";

export default function Example() {
  return (
    <LightBeams
      color="#b5cbe0"
      background="#101820"
      speed={14}
      intensity={0.65}
      angle={-20}
      minHeight={400}
      children="Make room for light."
      style={{"fontSize":34,"letterSpacing":"-.05em","color":"#edf1f6"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#bdd3e8" | Beam colour. |
| background | string | no | "#101820" | Background colour. |
| speed | number | no | 14 | One-way sweep duration in seconds. |
| intensity | number | no | .65 | Overall beam opacity from zero to one. |
| angle | number | no | -20 | Beam field rotation in degrees. |
| minHeight | number \| string | no | 400 | Minimum viewport height in pixels or a CSS length. |
| children | ReactNode | no | undefined | Optional content above the beams. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
