# Scan Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/scan-text
- **Source paths:** react `/ui-components/primitives/scan-text/ScanText.js` · css `/ui-components/primitives/scan-text/ScanText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A warm scanning light brings a dim headline into focus.

A warm scanning light brings a dim headline into focus. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "text": "Found in the light.",
  "color": "#f1d5ac",
  "dimColor": "#857467",
  "duration": 4,
  "beamWidth": 28,
  "paused": false
}
```

## Usage example

```jsx
import ScanText from "./ScanText";

export default function Example() {
  return (
    <ScanText
      text="Found in the light."
      color="#f1d5ac"
      dimColor="#857467"
      duration={4}
      beamWidth={28}
      paused={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to render, with one accessible copy. |
| color | string | no | "#f1d5ac" | Illuminated text colour. |
| dimColor | string | no | "#857467" | Base text colour beneath the scan. |
| duration | number | no | 4 | Time in seconds for each direction of the scan. |
| beamWidth | number | no | 28 | Spread of the light gradient. |
| paused | boolean | no | false | Pause the scan at its current position. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
