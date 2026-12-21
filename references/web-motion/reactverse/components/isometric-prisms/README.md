# Isometric Prisms

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/isometric-prisms
- **Source paths:** react `/ui-components/primitives/isometric-prisms/IsometricPrisms.js` · css `/ui-components/primitives/isometric-prisms/IsometricPrisms.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A staggered field of solid prisms floats above an isometric plane.

A staggered field of solid prisms floats above an isometric plane. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "color": "#9cabc9",
  "background": "#141923",
  "gridSize": 5,
  "speed": 5,
  "paused": false,
  "height": 420
}
```

## Usage example

```jsx
import IsometricPrisms from "./IsometricPrisms";

export default function Example() {
  return (
    <IsometricPrisms
      color="#9cabc9"
      background="#141923"
      gridSize={5}
      speed={5}
      paused={false}
      height={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#9cabc9" | Base colour used to shade the three prism faces. |
| background | string | no | "#141923" | Surface behind the prisms. |
| gridSize | number | no | 5 | Number of prisms along each grid axis, from 2 to 8. |
| speed | number | no | 5 | Duration of each rise or fall in seconds. |
| children | ReactNode | no | undefined | Optional foreground content. |
| height | number \| string | no | 420 | Reserved height of the effect. |
| paused | boolean | no | false | Pause the decorative animation. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
