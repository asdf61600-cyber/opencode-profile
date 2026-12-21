# Silk Waves

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/silk-waves
- **Source paths:** react `/ui-components/primitives/silk-waves/SilkWaves.js` · css `/ui-components/primitives/silk-waves/SilkWaves.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Soft ribbons of light drift like folds in silk.

Soft ribbons of light drift like folds in silk. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "color": "#b68e86",
  "highlightColor": "#f1d8ba",
  "background": "#21191e",
  "speed": 12,
  "intensity": 0.8,
  "angle": -18,
  "children": "A softer kind of motion.",
  "minHeight": 400,
  "style": {
    "fontSize": 36,
    "letterSpacing": "-.045em",
    "color": "#f5e9de"
  }
}
```

## Usage example

```jsx
import SilkWaves from "./SilkWaves";

export default function Example() {
  return (
    <SilkWaves
      color="#b68e86"
      highlightColor="#f1d8ba"
      background="#21191e"
      speed={12}
      intensity={0.8}
      angle={-18}
      children="A softer kind of motion."
      minHeight={400}
      style={{"fontSize":36,"letterSpacing":"-.045em","color":"#f5e9de"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#b68e86" | Colour of the fabric folds. |
| highlightColor | string | no | "#f1d8ba" | Brightest colour along each fold. |
| background | string | no | "#21191e" | Container background. |
| speed | number | no | 12 | Base animation cycle length in seconds. |
| intensity | number | no | 0.8 | Opacity of the wave layer, from 0 to 1. |
| angle | number | no | -18 | Overall fabric angle in degrees. |
| children | ReactNode | no | undefined | Optional foreground React content. |
| minHeight | number \| string | no | 380 | Minimum height in pixels or a CSS length. The component can fill a taller parent. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
