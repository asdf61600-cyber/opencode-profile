# Arc Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/arc-text
- **Source paths:** react `/ui-components/primitives/arc-text/ArcText.js` · css `/ui-components/primitives/arc-text/ArcText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Circular typography slowly revolves around your content.

Circular typography slowly revolves around your content. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "text": "DESIGNED TO FEEL DIFFERENT · MADE TO MOVE · ",
  "radius": 100,
  "fontSize": 18,
  "letterSpacing": 4,
  "color": "#dfc6a6",
  "speed": 30,
  "reverse": false,
  "paused": false,
  "children": "↗",
  "style": {
    "fontSize": 70,
    "color": "#e8d8c2"
  }
}
```

## Usage example

```jsx
import ArcText from "./ArcText";

export default function Example() {
  return (
    <ArcText
      text="DESIGNED TO FEEL DIFFERENT · MADE TO MOVE · "
      radius={100}
      fontSize={18}
      letterSpacing={4}
      color="#dfc6a6"
      speed={30}
      reverse={false}
      paused={false}
      children="↗"
      style={{"fontSize":70,"color":"#e8d8c2"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text placed along the circular path; keep its length within the circumference for the chosen size. |
| radius | number | no | 110 | Text path radius in SVG units. |
| fontSize | number | no | 18 | Circular text size in SVG units. |
| letterSpacing | number | no | 4 | Letter spacing in SVG units. |
| color | string | no | "#e5d0b6" | Circular text colour. |
| speed | number | no | 30 | Revolution duration in seconds. |
| reverse | boolean | no | false | Reverse the rotation direction. |
| paused | boolean | no | false | Pause the rotation. |
| children | ReactNode | no | undefined | Optional content in the centre. It does not rotate. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
