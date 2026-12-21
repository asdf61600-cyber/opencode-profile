# Dot Matrix Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/dot-matrix-text
- **Source paths:** react `/ui-components/primitives/dot-matrix-text/DotMatrixText.js` · css `/ui-components/primitives/dot-matrix-text/DotMatrixText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Amber pinpoints form a crisp matrix display with a soft travelling pulse.

Amber pinpoints form a crisp matrix display with a soft travelling pulse. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "text": "STAY\nCURIOUS.",
  "color": "#e9b777",
  "offColor": "#ffffff0c",
  "background": "#1b1916",
  "cellSize": 7,
  "radius": 0.33,
  "speed": 3,
  "paused": false
}
```

## Usage example

```jsx
import DotMatrixText from "./DotMatrixText";

export default function Example() {
  return (
    <DotMatrixText
      text="STAY\nCURIOUS."
      color="#e9b777"
      offColor="#ffffff0c"
      background="#1b1916"
      cellSize={7}
      radius={0.33}
      speed={3}
      paused={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text, with newline support. Latin letters render in uppercase. |
| color | string | no | "#e9b777" | Lit dot colour. |
| offColor | string | no | "#ffffff0c" | Unlit dot colour. |
| background | string | no | "#1b1916" | Display background. |
| cellSize | number | no | 6 | Display scale in pixels per cell. |
| radius | number | no | 0.33 | Dot radius as a fraction of each cell. |
| speed | number | no | 3 | Pulse cycle in seconds. |
| paused | boolean | no | false | Pause the travelling pulse. |
| glyphs | Record<string, number[]> | no | undefined | Optional glyph overrides. Each character uses five columns with row flags from 1 through 64. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
