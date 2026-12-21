# Dot Field

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/dot-field
- **Source paths:** react `/ui-components/primitives/dot-field/DotField.js` · css `/ui-components/primitives/dot-field/DotField.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A field of dots that parts and brightens around your pointer.

A field of dots that parts and brightens around your pointer. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "color": "#887e9c",
  "activeColor": "#f1bd98",
  "background": "#131019",
  "spacing": 20,
  "dotSize": 1.5,
  "radius": 150,
  "strength": 32,
  "speed": 0.6,
  "minHeight": 420
}
```

## Usage example

```jsx
import DotField from "./DotField";

export default function Example() {
  return (
    <DotField
      color="#887e9c"
      activeColor="#f1bd98"
      background="#131019"
      spacing={20}
      dotSize={1.5}
      radius={150}
      strength={32}
      speed={0.6}
      minHeight={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#77708d" | Resting dot colour. |
| activeColor | string | no | "#edbb98" | Dot colour inside the pointer radius. |
| background | string | no | "#131019" | CSS background behind the dots. |
| spacing | number | no | 22 | Distance between dots in pixels; very large canvases use a capped dot count. |
| dotSize | number | no | 1.4 | Dot radius in pixels. |
| radius | number | no | 150 | Pointer influence radius in pixels. |
| strength | number | no | 28 | Maximum displacement in pixels. |
| speed | number | no | .6 | Idle wave speed; 0 keeps the wave still. |
| minHeight | number \| string | no | 340 | Minimum height in pixels or a CSS length. The component can fill a taller parent. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
