# Tilt Card

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/tilt-card
- **Source paths:** react `/ui-components/primitives/tilt-card/TiltCard.js` · css `/ui-components/primitives/tilt-card/TiltCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A card with pointer-driven perspective and a moving reflection.

A card with pointer-driven perspective and a moving reflection. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "children": "Beyond the flat.",
  "maxTilt": 16,
  "glare": 0.25,
  "background": "radial-gradient(ellipse at 90% 5%, #dabdf67a, transparent 60%), linear-gradient(135deg, #383344, #17141e)",
  "borderRadius": 22,
  "minHeight": 290,
  "style": {
    "fontSize": "clamp(2rem, 4vw, 3.5rem)",
    "fontWeight": 500,
    "letterSpacing": "-.05em",
    "display": "grid",
    "alignItems": "end"
  }
}
```

## Usage example

```jsx
import TiltCard from "./TiltCard";

export default function Example() {
  return (
    <TiltCard
      children="Beyond the flat."
      maxTilt={16}
      glare={0.25}
      background="radial-gradient(ellipse at 90% 5%, #dabdf67a, transparent 60%), linear-gradient(135deg, #383344, #17141e)"
      borderRadius={22}
      minHeight={290}
      style={{"fontSize":"clamp(2rem, 4vw, 3.5rem)","fontWeight":500,"letterSpacing":"-.05em","display":"grid","alignItems":"end"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Card contents. Text, media and actions are supplied by the caller. |
| maxTilt | number | no | 12 | Total pointer rotation range in degrees. |
| glare | number | no | .22 | Maximum reflection opacity from 0 to 1. |
| background | string | no | "#252232" | Any CSS background value. |
| borderRadius | number | no | 22 | Corner radius in pixels. |
| minHeight | number \| string | no | 260 | Minimum height in pixels or a CSS length. The component can fill a taller parent. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
