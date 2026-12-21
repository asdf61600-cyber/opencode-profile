# Outline Echo

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/outline-echo
- **Source paths:** react `/ui-components/primitives/outline-echo/OutlineEcho.js` · css `/ui-components/primitives/outline-echo/OutlineEcho.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Outlined copies of your type fan into a shifting dimensional echo.

Outlined copies of your type fan into a shifting dimensional echo. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "text": "AFTER\nHOURS",
  "color": "#f2e3d2",
  "outlineColor": "#bc8061",
  "layers": 5,
  "distance": 7,
  "style": {
    "fontSize": 65
  }
}
```

## Usage example

```jsx
import OutlineEcho from "./OutlineEcho";

export default function Example() {
  return (
    <OutlineEcho
      text="AFTER\nHOURS"
      color="#f2e3d2"
      outlineColor="#bc8061"
      layers={5}
      distance={7}
      style={{"fontSize":65}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Display text, including line breaks. |
| color | string | no | "#e8d9f4" | Front face colour. |
| outlineColor | string | no | "#9d76b5" | Outlined echo colour. |
| layers | number | no | 5 | Number of outlined copies, clamped between one and ten. |
| distance | number | no | 7 | Layer displacement in pixels. |
| active | boolean | no | undefined | Optional controlled expansion state; otherwise hover or keyboard focus shifts the echoes. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
