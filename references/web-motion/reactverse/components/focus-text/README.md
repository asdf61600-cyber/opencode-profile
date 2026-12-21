# Focus Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/focus-text
- **Source paths:** react `/ui-components/primitives/focus-text/FocusText.js` · css `/ui-components/primitives/focus-text/FocusText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> Shift focus between words with a moving frame and soft blur.

Shift focus between words with a moving frame and soft blur. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "text": "Find your focus.",
  "defaultIndex": 1,
  "blur": 4,
  "color": "#e8e0f1",
  "accentColor": "#d0b8ec",
  "style": {
    "fontSize": 54,
    "fontWeight": 500,
    "letterSpacing": "-.055em"
  }
}
```

## Usage example

```jsx
import FocusText from "./FocusText";

export default function Example() {
  return (
    <FocusText
      text="Find your focus."
      defaultIndex={1}
      blur={4}
      color="#e8e0f1"
      accentColor="#d0b8ec"
      style={{"fontSize":54,"fontWeight":500,"letterSpacing":"-.055em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to split into selectable words. |
| defaultIndex | number | no | 0 | Initially focused word index. |
| activeIndex | number | no | undefined | Optional controlled word index. |
| onActiveChange | function | no | undefined | Called with the selected word index on pointer or keyboard input. |
| blur | number | no | 3 | Blur radius for inactive words in pixels. |
| color | string | no | "#e8e0f1" | Text colour. |
| accentColor | string | no | "#d0b8ec" | Corner frame colour. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
