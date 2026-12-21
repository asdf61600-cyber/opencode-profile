# Halftone Wave

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/halftone-wave
- **Source paths:** react `/ui-components/primitives/halftone-wave/HalftoneWave.js` · css `/ui-components/primitives/halftone-wave/HalftoneWave.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Waves of growing dots roll through a soft halftone field.

Waves of growing dots roll through a soft halftone field. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "color": "#abb9d9",
  "background": "#12151f",
  "columns": 26,
  "rows": 15,
  "speed": 4,
  "dotSize": 3,
  "minHeight": 400,
  "children": "In a different rhythm.",
  "style": {
    "color": "#e8eafa",
    "fontSize": 35,
    "letterSpacing": "-.05em"
  }
}
```

## Usage example

```jsx
import HalftoneWave from "./HalftoneWave";

export default function Example() {
  return (
    <HalftoneWave
      color="#abb9d9"
      background="#12151f"
      columns={26}
      rows={15}
      speed={4}
      dotSize={3}
      minHeight={400}
      children="In a different rhythm."
      style={{"color":"#e8eafa","fontSize":35,"letterSpacing":"-.05em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#b4bfdc" | Dot colour. |
| background | string | no | "#12151f" | Background colour. |
| columns | number | no | 26 | Column count, clamped to 4–50. |
| rows | number | no | 15 | Row count, clamped to 4–30. |
| speed | number | no | 4 | Wave cycle duration in seconds. |
| dotSize | number | no | 3 | Dot radius in SVG units. |
| minHeight | number \| string | no | 360 | Minimum container height in pixels or a CSS length. |
| children | ReactNode | no | undefined | Optional content above the halftone pattern. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
