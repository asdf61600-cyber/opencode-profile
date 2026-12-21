# Embossed Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/embossed-text
- **Source paths:** react `/ui-components/primitives/embossed-text/EmbossedText.js` · css `/ui-components/primitives/embossed-text/EmbossedText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Sculpted metallic lettering catches the light as your pointer moves.

Sculpted metallic lettering catches the light as your pointer moves. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

## Demo props

```json
{
  "text": "Made of\nsubstance.",
  "color": "#aaa294",
  "highlight": "#fff2d5",
  "shadow": "#302820",
  "depth": 2,
  "interactive": true,
  "style": {
    "fontSize": 62,
    "letterSpacing": "-.05em"
  }
}
```

## Usage example

```jsx
import EmbossedText from "./EmbossedText";

export default function Example() {
  return (
    <EmbossedText
      text="Made of\nsubstance."
      color="#aaa294"
      highlight="#fff2d5"
      shadow="#302820"
      depth={2}
      interactive={true}
      style={{"fontSize":62,"letterSpacing":"-.05em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Your text; newlines and wrapping are supported. |
| color | string | no | "#a9a39a" | Base metallic face colour. |
| highlight | string | no | "#fff5df" | Light on the raised edge. |
| shadow | string | no | "#27221b" | Shadow below the raised edge. |
| depth | number | no | 2 | Edge depth in pixels, clamped to zero or above. |
| interactive | boolean | no | true | Move the light direction with the pointer. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
