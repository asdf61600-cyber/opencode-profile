# Contour Field

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/contour-field
- **Source paths:** react `/ui-components/primitives/contour-field/ContourField.js` · css `/ui-components/primitives/contour-field/ContourField.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Slowly turning contour lines respond to the pointer.

Slowly turning contour lines respond to the pointer. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "color": "#bbabce",
  "background": "#19161e",
  "lines": 24,
  "spacing": 12,
  "speed": 24,
  "lineWidth": 0.9,
  "interactive": true,
  "children": "Off the map.",
  "minHeight": 400,
  "style": {
    "fontSize": 40,
    "letterSpacing": "-.05em",
    "color": "#eee6f3"
  }
}
```

## Usage example

```jsx
import ContourField from "./ContourField";

export default function Example() {
  return (
    <ContourField
      color="#bbabce"
      background="#19161e"
      lines={24}
      spacing={12}
      speed={24}
      lineWidth={0.9}
      interactive={true}
      children="Off the map."
      minHeight={400}
      style={{"fontSize":40,"letterSpacing":"-.05em","color":"#eee6f3"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#bbabce" | Contour stroke colour. |
| background | string | no | "#19161e" | Container background. |
| lines | number | no | 22 | Number of contours, clamped from 3 to 45. |
| spacing | number | no | 12 | Distance between contour radii in SVG units. |
| speed | number | no | 24 | Duration of each drifting cycle in seconds. |
| lineWidth | number | no | 0.8 | Contour stroke width. |
| interactive | boolean | no | true | Let the field follow the pointer with a slight offset. |
| children | ReactNode | no | undefined | Optional foreground React content. |
| minHeight | number \| string | no | 380 | Minimum height in pixels or a CSS length. The component can fill a taller parent. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
