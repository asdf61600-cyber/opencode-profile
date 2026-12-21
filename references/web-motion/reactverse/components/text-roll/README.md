# Text Roll

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/text-roll
- **Source paths:** react `/ui-components/primitives/text-roll/TextRoll.js` · css `/ui-components/primitives/text-roll/TextRoll.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Letters roll into a second colour on hover or focus.

Letters roll into a second colour on hover or focus. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "text": "MAKE IT MOVE",
  "stagger": 30,
  "duration": 550,
  "direction": "up",
  "color": "#eee5f2",
  "hoverColor": "#d1b0e8",
  "style": {
    "fontSize": 44,
    "fontWeight": 550,
    "letterSpacing": "-.05em"
  }
}
```

## Usage example

```jsx
import TextRoll from "./TextRoll";

export default function Example() {
  return (
    <TextRoll
      text="MAKE IT MOVE"
      stagger={30}
      duration={550}
      direction="up"
      color="#eee5f2"
      hoverColor="#d1b0e8"
      style={{"fontSize":44,"fontWeight":550,"letterSpacing":"-.05em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to animate. Spaces and Unicode characters are preserved. |
| active | boolean | no | undefined | Optional controlled animation state; otherwise hover and keyboard focus trigger the effect. |
| stagger | number | no | 25 | Delay between letters in milliseconds. |
| duration | number | no | 500 | Each letter transition duration in milliseconds. |
| direction | string | no | "up" | "up" or "down". |
| color | string | no | "inherit" | Initial text colour. |
| hoverColor | string | no | "#cfbae8" | Revealed text colour. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
