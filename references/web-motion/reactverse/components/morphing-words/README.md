# Morphing Words

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/morphing-words
- **Source paths:** react `/ui-components/primitives/morphing-words/MorphingWords.js` · css `/ui-components/primitives/morphing-words/MorphingWords.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Words dissolve through a soft blur while the headline keeps its width.

Words dissolve through a soft blur while the headline keeps its width. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "words": [
    "Make it tangible.",
    "Make it thoughtful.",
    "Make it yours."
  ],
  "interval": 3000,
  "color": "#e5d4c3",
  "paused": false
}
```

## Usage example

```jsx
import MorphingWords from "./MorphingWords";

export default function Example() {
  return (
    <MorphingWords
      words={["Make it tangible.","Make it thoughtful.","Make it yours."]}
      interval={3000}
      color="#e5d4c3"
      paused={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| words | string[] | no | [] | Words or phrases to cycle through. |
| interval | number | no | 3000 | Time between changes in milliseconds, with a minimum of 1000. |
| color | string | no | "#e5d4c3" | Text colour. |
| paused | boolean | no | false | Stop advancing the displayed phrase. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
