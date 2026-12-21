# Ribbon Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/ribbon-text
- **Source paths:** react `/ui-components/primitives/ribbon-text/RibbonText.js` · css `/ui-components/primitives/ribbon-text/RibbonText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A travelling wave bends letters through light and shade.

A travelling wave bends letters through light and shade. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "text": "Soft spoken.",
  "color": "#e5c6a7",
  "amplitude": 12,
  "speed": 3,
  "stagger": 90,
  "paused": false,
  "style": {
    "fontSize": 64
  }
}
```

## Usage example

```jsx
import RibbonText from "./RibbonText";

export default function Example() {
  return (
    <RibbonText
      text="Soft spoken."
      color="#e5c6a7"
      amplitude={12}
      speed={3}
      stagger={90}
      paused={false}
      style={{"fontSize":64}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to render; characters are read once by assistive technology. |
| color | string | no | "#ead8c5" | Letter colour. |
| amplitude | number | no | 12 | Vertical wave height in pixels. |
| speed | number | no | 3 | Wave cycle duration in seconds. |
| stagger | number | no | 90 | Phase offset between letters in milliseconds. |
| paused | boolean | no | false | Freeze the wave at its current position. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
