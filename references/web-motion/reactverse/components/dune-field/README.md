# Dune Field

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/dune-field
- **Source paths:** react `/ui-components/primitives/dune-field/DuneField.js` · css `/ui-components/primitives/dune-field/DuneField.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Layered dunes drift beneath fine ridges of warm light.

Layered dunes drift beneath fine ridges of warm light. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "color": "#b0805d",
  "highlightColor": "#ebcba0",
  "background": "#231b18",
  "speed": 18,
  "minHeight": 400,
  "children": "A slower kind of motion.",
  "style": {
    "color": "#f4e5d0",
    "fontSize": 35,
    "alignItems": "start",
    "paddingTop": 55,
    "letterSpacing": "-.05em"
  }
}
```

## Usage example

```jsx
import DuneField from "./DuneField";

export default function Example() {
  return (
    <DuneField
      color="#b0805d"
      highlightColor="#ebcba0"
      background="#231b18"
      speed={18}
      minHeight={400}
      children="A slower kind of motion."
      style={{"color":"#f4e5d0","fontSize":35,"alignItems":"start","paddingTop":55,"letterSpacing":"-.05em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#bb8d66" | Main dune colour. |
| highlightColor | string | no | "#efd3a8" | Ridge highlight and gradient colour. |
| background | string | no | "#211a18" | Sky and shadow colour. |
| speed | number | no | 18 | One-way drift duration in seconds. |
| minHeight | number \| string | no | 380 | Minimum container height in pixels or a CSS length. |
| children | ReactNode | no | undefined | Optional caller content above the landscape. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
