# Spectrum Loader

- **Category:** Feedback
- **Tags:** Feedback, React, Animation
- **Page:** https://reactverse.dev/components/spectrum-loader
- **Source paths:** react `/ui-components/primitives/spectrum-loader/SpectrumLoader.js` · css `/ui-components/primitives/spectrum-loader/SpectrumLoader.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A quiet spectrum of rounded bars rises and falls in a travelling rhythm.

A quiet spectrum of rounded bars rises and falls in a travelling rhythm. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

## Demo props

```json
{
  "color": "#b39bcc",
  "endColor": "#ddb18b",
  "bars": 17,
  "width": 180,
  "height": 75,
  "speed": 1.3,
  "paused": false,
  "label": "Loading collection"
}
```

## Usage example

```jsx
import SpectrumLoader from "./SpectrumLoader";

export default function Example() {
  return (
    <SpectrumLoader
      color="#b39bcc"
      endColor="#ddb18b"
      bars={17}
      width={180}
      height={75}
      speed={1.3}
      paused={false}
      label="Loading collection"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#be9fcb" | Colour at the start of the spectrum. |
| endColor | string | no | "#dcac89" | Colour at the end of the spectrum. |
| bars | number | no | 13 | Bar count, clamped to 3–40. |
| width | number \| string | no | 160 | Width, capped to the parent. |
| height | number \| string | no | 64 | Height of the loading visual. |
| speed | number | no | 1.3 | Pulse duration in seconds. |
| paused | boolean | no | false | Pause the current animation. |
| label | string | no | "Loading" | Accessible status text. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
