# Gradient Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/gradient-text
- **Source paths:** react `/ui-components/primitives/gradient-text/GradientText.js` · css `/ui-components/primitives/gradient-text/GradientText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A flowing colour gradient inside your type.

A flowing colour gradient inside your type. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "text": "Stay curious.",
  "colors": [
    "#f6b8a4",
    "#eee5ff",
    "#a99bff",
    "#f6b8a4"
  ],
  "duration": 6,
  "angle": 110,
  "animated": true
}
```

## Usage example

```jsx
import GradientText from "./GradientText";

export default function Example() {
  return (
    <GradientText
      text="Stay curious."
      colors={["#f6b8a4","#eee5ff","#a99bff","#f6b8a4"]}
      duration={6}
      angle={110}
      animated={true}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to render; font size and weight inherit from the caller. |
| colors | string[] | no | ["#f6b8a4","#eee5ff","#a99bff","#f6b8a4"] | Gradient colour stops. A single colour renders a solid fill. |
| duration | number | no | 6 | Animation cycle duration in seconds. |
| angle | number | no | 110 | Gradient angle in degrees. |
| animated | boolean | no | true | Enable or disable the moving gradient. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
