# Extruded Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/extruded-text
- **Source paths:** react `/ui-components/primitives/extruded-text/ExtrudedText.js` · css `/ui-components/primitives/extruded-text/ExtrudedText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Solid dimensional type that tilts toward the pointer.

Solid dimensional type that tilts toward the pointer. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "text": "DEPTH",
  "color": "#eee5d7",
  "sideColor": "#756772",
  "depth": 16,
  "rotateX": 14,
  "rotateY": -16,
  "interactive": true,
  "style": {
    "fontSize": 84,
    "letterSpacing": "-.055em"
  }
}
```

## Usage example

```jsx
import ExtrudedText from "./ExtrudedText";

export default function Example() {
  return (
    <ExtrudedText
      text="DEPTH"
      color="#eee5d7"
      sideColor="#756772"
      depth={16}
      rotateX={14}
      rotateY={-16}
      interactive={true}
      style={{"fontSize":84,"letterSpacing":"-.055em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to render as a dimensional object. It is announced only once. |
| color | string | no | "#eee5d7" | Front face colour. |
| sideColor | string | no | "#756772" | Extruded edge colour. |
| depth | number | no | 12 | Depth in pixels, built from 1 to 24 layers. |
| rotateX | number | no | 14 | Resting vertical tilt in degrees. |
| rotateY | number | no | -16 | Resting horizontal tilt in degrees. |
| interactive | boolean | no | true | Add pointer-controlled rotation. Reduced-motion users see static flat text. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
