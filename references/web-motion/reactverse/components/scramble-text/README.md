# Scramble Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/scramble-text
- **Source paths:** react `/ui-components/primitives/scramble-text/ScrambleText.js` · css `/ui-components/primitives/scramble-text/ScrambleText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> Characters shuffle into place on hover, focus, or scroll.

Characters shuffle into place on hover, focus, or scroll. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "text": "MAKE SOME NOISE",
  "duration": 900,
  "characters": "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  "trigger": "hover",
  "color": "#eee7fa",
  "scrambleColor": "#a78ce6"
}
```

## Usage example

```jsx
import ScrambleText from "./ScrambleText";

export default function Example() {
  return (
    <ScrambleText
      text="MAKE SOME NOISE"
      duration={900}
      characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
      trigger="hover"
      color="#eee7fa"
      scrambleColor="#a78ce6"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to reveal. The accessible label always contains the complete text. |
| duration | number | no | 900 | Reveal duration in milliseconds. |
| characters | string | no | "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" | Characters sampled while letters are unresolved. |
| trigger | string | no | "hover" | Use hover for pointer and keyboard focus, or view for one reveal on entering the viewport. |
| color | string | no | "currentColor" | Final text colour. |
| scrambleColor | string | no | "#8d82ba" | Colour of the unresolved characters. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
