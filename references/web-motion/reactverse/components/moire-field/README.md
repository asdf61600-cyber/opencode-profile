# Moire Field

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/moire-field
- **Source paths:** react `/ui-components/primitives/moire-field/MoireField.js` · css `/ui-components/primitives/moire-field/MoireField.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Interference patterns drift as two fine-line fields cross.

Interference patterns drift as two fine-line fields cross. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "color": "#ac94c4",
  "background": "#17131d",
  "spacing": 12,
  "speed": 30,
  "interactive": true,
  "minHeight": 400,
  "children": "Between the lines.",
  "style": {
    "fontSize": 38,
    "letterSpacing": "-.05em",
    "color": "#f2eaf8"
  }
}
```

## Usage example

```jsx
import MoireField from "./MoireField";

export default function Example() {
  return (
    <MoireField
      color="#ac94c4"
      background="#17131d"
      spacing={12}
      speed={30}
      interactive={true}
      minHeight={400}
      children="Between the lines."
      style={{"fontSize":38,"letterSpacing":"-.05em","color":"#f2eaf8"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#c3b5d6" | Colour of both line fields. |
| background | string | no | "#17131d" | Background CSS colour. |
| spacing | number | no | 12 | Distance between rings in pixels, clamped to at least four. |
| speed | number | no | 30 | Animation cycle duration in seconds. |
| interactive | boolean | no | true | Let horizontal pointer movement rotate the upper field. |
| minHeight | number \| string | no | 360 | Minimum height in pixels or a CSS length. |
| children | ReactNode | no | undefined | Optional content layered over the pattern. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
