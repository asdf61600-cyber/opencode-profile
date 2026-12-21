# Chroma Mesh

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/chroma-mesh
- **Source paths:** react `/ui-components/primitives/chroma-mesh/ChromaMesh.js` · css `/ui-components/primitives/chroma-mesh/ChromaMesh.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> Slow-moving colour clouds with a fine grain texture.

Slow-moving colour clouds with a fine grain texture. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "colors": [
    "#251648",
    "#e27669",
    "#a798ed",
    "#f1cfa0"
  ],
  "duration": 18,
  "blur": 60,
  "grain": 0.12,
  "paused": false,
  "minHeight": 420
}
```

## Usage example

```jsx
import ChromaMesh from "./ChromaMesh";

export default function Example() {
  return (
    <ChromaMesh
      colors={["#251648","#e27669","#a798ed","#f1cfa0"]}
      duration={18}
      blur={60}
      grain={0.12}
      paused={false}
      minHeight={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| colors | string[] | no | ["#251648", "#e27669", "#a798ed", "#f1cfa0"] | Colour palette for the four overlapping clouds. Empty palettes use a single dark fallback. |
| duration | number | no | 18 | Length of each animation cycle in seconds. |
| blur | number | no | 60 | Blur radius in pixels. |
| grain | number | no | 0.12 | Texture opacity from 0 to 1. |
| minHeight | number \| string | no | 340 | Minimum height in pixels or a CSS length. The component can fill a taller parent. |
| paused | boolean | no | false | Pause the clouds at their current position. |
| children | ReactNode | no | undefined | Optional content layered above the background. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
