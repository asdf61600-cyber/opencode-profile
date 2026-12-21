# Split Text

- **Category:** Text Effects
- **Tags:** Text, CSS, Animation
- **Page:** https://reactverse.dev/components/split-text
- **Source paths:** react `/ui-components/primitives/split-text/SplitText.js` · css `/ui-components/primitives/split-text/SplitText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A staggered character reveal as text enters the viewport.

Character by character, make an entrance. A crisp staggered reveal for words worth reading. The component uses only React and a local CSS module. All content is supplied by the caller, and motion respects reduced-motion preferences.

## Demo props

```json
{
  "text": "Make a move.",
  "delay": 35,
  "duration": 650,
  "distance": 24,
  "color": "#c5bbef"
}
```

## Usage example

```jsx
import SplitText from "./SplitText";

export default function Example() {
  return (
    <SplitText
      text="Make a move."
      delay={35}
      duration={650}
      distance={24}
      color="#c5bbef"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Your text |
| as | string | no | "span" | HTML element used for the text wrapper. |
| delay | number | no | 35 | Character delay |
| duration | number | no | 650 | Reveal duration |
| distance | number | no | 24 | Travel distance |
| color | string | no | "inherit" | Text color |
| className | string | no | "" | Additional CSS class names, merged with base component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
