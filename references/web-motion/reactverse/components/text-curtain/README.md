# Text Curtain

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/text-curtain
- **Source paths:** react `/ui-components/primitives/text-curtain/TextCurtain.js` · css `/ui-components/primitives/text-curtain/TextCurtain.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Lines rise through invisible masks with a measured editorial reveal.

Lines rise through invisible masks with a measured editorial reveal. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

## Demo props

```json
{
  "text": "A little less.\nA little better.",
  "revealed": true,
  "duration": 1000,
  "stagger": 170,
  "color": "#e8d8c2",
  "style": {
    "fontSize": 54
  }
}
```

## Usage example

```jsx
import TextCurtain from "./TextCurtain";

export default function Example() {
  return (
    <TextCurtain
      text="A little less.\nA little better."
      revealed={true}
      duration={1000}
      stagger={170}
      color="#e8d8c2"
      style={{"fontSize":54}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Your text, with each newline starting a separate reveal line. |
| revealed | boolean | no | true | Show the lines. Toggle this prop to play or reverse the reveal; initial mount also reveals. |
| duration | number | no | 850 | Transition duration in milliseconds. |
| stagger | number | no | 130 | Delay between lines in milliseconds. |
| color | string | no | "currentColor" | Text colour. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
