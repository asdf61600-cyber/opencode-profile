# Flip Card

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/flip-card
- **Source paths:** react `/ui-components/primitives/flip-card/FlipCard.js` · css `/ui-components/primitives/flip-card/FlipCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> Two faces, one card. Flip it with a keyboard-accessible control.

Two faces, one card. Flip it with a keyboard-accessible control. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "front": "A different perspective.",
  "back": "There is more to the story.",
  "frontBackground": "radial-gradient(ellipse at 100% 0%, #f2b394, transparent 60%), #d8cfe5",
  "backBackground": "radial-gradient(ellipse at 0% 100%, #695777, transparent 70%), #27202e",
  "frontColor": "#302336",
  "backColor": "#f5eefa",
  "frontLabel": "Turn it over",
  "backLabel": "Back to the front",
  "minHeight": 320,
  "borderRadius": 22,
  "style": {
    "fontSize": "clamp(1.8rem, 3vw, 2.8rem)",
    "fontWeight": 500,
    "letterSpacing": "-.04em",
    "lineHeight": 1.1
  }
}
```

## Usage example

```jsx
import FlipCard from "./FlipCard";

export default function Example() {
  return (
    <FlipCard
      front="A different perspective."
      back="There is more to the story."
      frontBackground="radial-gradient(ellipse at 100% 0%, #f2b394, transparent 60%), #d8cfe5"
      backBackground="radial-gradient(ellipse at 0% 100%, #695777, transparent 70%), #27202e"
      frontColor="#302336"
      backColor="#f5eefa"
      frontLabel="Turn it over"
      backLabel="Back to the front"
      minHeight={320}
      borderRadius={22}
      style={{"fontSize":"clamp(1.8rem, 3vw, 2.8rem)","fontWeight":500,"letterSpacing":"-.04em","lineHeight":1.1}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| front | ReactNode | no | undefined | Content for the front face. |
| back | ReactNode | no | undefined | Content for the reverse face. |
| flipped | boolean | no | undefined | Optional controlled state. Omit to let the component manage its own state. |
| defaultFlipped | boolean | no | false | Initial state when uncontrolled. |
| onFlip | function | no | undefined | Called with the next boolean state when the toggle is pressed. |
| frontBackground | string | no | "#dfd8ec" | CSS background for the front face. |
| backBackground | string | no | "#373044" | CSS background for the back face. |
| frontColor | string | no | "#292133" | Front face text colour. |
| backColor | string | no | "#f4ecff" | Back face text colour. |
| frontLabel | string | no | "Flip card" | Accessible and visible label for the flip control on the front. |
| backLabel | string | no | "Go back" | Accessible and visible label for the return control. |
| minHeight | number \| string | no | 300 | Minimum height in pixels or a CSS length. The component can fill a taller parent. |
| borderRadius | number | no | 22 | Corner radius in pixels. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
