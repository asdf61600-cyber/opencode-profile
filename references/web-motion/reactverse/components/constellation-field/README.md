# Constellation Field

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/constellation-field
- **Source paths:** react `/ui-components/primitives/constellation-field/ConstellationField.js` · css `/ui-components/primitives/constellation-field/ConstellationField.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Fine star maps drift and twinkle behind your content.

Fine star maps drift and twinkle behind your content. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

## Demo props

```json
{
  "color": "#b1c7e3",
  "background": "#101923",
  "count": 55,
  "speed": 45,
  "paused": false,
  "minHeight": 400,
  "children": "Somewhere beyond.",
  "style": {
    "fontSize": 42,
    "color": "#dfe9f3",
    "letterSpacing": "-.05em"
  }
}
```

## Usage example

```jsx
import ConstellationField from "./ConstellationField";

export default function Example() {
  return (
    <ConstellationField
      color="#b1c7e3"
      background="#101923"
      count={55}
      speed={45}
      paused={false}
      minHeight={400}
      children="Somewhere beyond."
      style={{"fontSize":42,"color":"#dfe9f3","letterSpacing":"-.05em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#aec3dc" | Colour of stars and connecting lines. |
| background | string | no | "#111923" | Background colour. |
| count | number | no | 45 | Number of deterministic stars, clamped to 8–90. |
| speed | number | no | 45 | Duration of the slow sky drift in seconds. |
| paused | boolean | no | false | Pause decorative motion. |
| minHeight | number \| string | no | 360 | Minimum height of the bounded background. |
| children | ReactNode | no | undefined | Your foreground content. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
