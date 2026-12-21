# Typewriter Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/typewriter-text
- **Source paths:** react `/ui-components/primitives/typewriter-text/TypewriterText.js` · css `/ui-components/primitives/typewriter-text/TypewriterText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A crisp typing loop with a steady, blinking cursor.

A crisp typing loop with a steady, blinking cursor. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "phrases": [
    "something different.",
    "a little unexpected.",
    "your next idea."
  ],
  "prefix": "Build ",
  "typingSpeed": 85,
  "deletingSpeed": 35,
  "pause": 1600,
  "loop": true,
  "cursorColor": "#cdb5eb",
  "style": {
    "fontSize": 38,
    "letterSpacing": "-.045em",
    "fontWeight": 500
  }
}
```

## Usage example

```jsx
import TypewriterText from "./TypewriterText";

export default function Example() {
  return (
    <TypewriterText
      phrases={["something different.","a little unexpected.","your next idea."]}
      prefix="Build "
      typingSpeed={85}
      deletingSpeed={35}
      pause={1600}
      loop={true}
      cursorColor="#cdb5eb"
      style={{"fontSize":38,"letterSpacing":"-.045em","fontWeight":500}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| phrases | string[] | no | [] | Array of phrases to type in sequence. Empty arrays display no text. |
| typingSpeed | number | no | 80 | Milliseconds between typed characters. |
| deletingSpeed | number | no | 40 | Milliseconds between deleted characters. |
| pause | number | no | 1400 | Pause after completing a phrase, in milliseconds. |
| loop | boolean | no | true | Repeat the sequence. When false, stop at the final phrase. |
| cursorColor | string | no | "#cdb5eb" | Cursor colour. Reduced-motion users see a static phrase and cursor. |
| prefix | string | no | "" | Optional static text before the typed phrase. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
