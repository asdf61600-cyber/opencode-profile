# Paper Peel

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/paper-peel
- **Source paths:** react `/ui-components/primitives/paper-peel/PaperPeel.js` · css `/ui-components/primitives/paper-peel/PaperPeel.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A paper corner curls upward and rolls back to reveal the face beneath.

A paper corner curls upward and rolls back to reveal the face beneath. A projected curved surface shows the paper underside, changing light, and a moving cast shadow. Supply both faces as React content and customize the curl through props. Respects reduced-motion preferences.

## Demo props

```json
{
  "front": "A little curiosity.",
  "back": "Goes a long way.",
  "frontBackground": "#ddd2be",
  "backBackground": "#62536e",
  "frontColor": "#302b28",
  "backColor": "#f7f0ff",
  "peelSize": 75,
  "minHeight": 340,
  "borderRadius": 16,
  "frontLabel": "Take a peek",
  "backLabel": "Again",
  "style": {
    "fontSize": 44,
    "fontWeight": 500,
    "letterSpacing": "-.055em",
    "lineHeight": 1.05
  },
  "undersideColor": "#f3ead7",
  "curlRadius": 55,
  "duration": 1400
}
```

## Usage example

```jsx
import PaperPeel from "./PaperPeel";

export default function Example() {
  return (
    <PaperPeel
      front="A little curiosity."
      back="Goes a long way."
      frontBackground="#ddd2be"
      backBackground="#62536e"
      frontColor="#302b28"
      backColor="#f7f0ff"
      peelSize={75}
      minHeight={340}
      borderRadius={16}
      frontLabel="Take a peek"
      backLabel="Again"
      style={{"fontSize":44,"fontWeight":500,"letterSpacing":"-.055em","lineHeight":1.05}}
      undersideColor="#f3ead7"
      curlRadius={55}
      duration={1400}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| front | ReactNode | no | undefined | Any React node for the front face. |
| back | ReactNode | no | undefined | Any React node for the revealed face. |
| peeled | boolean | no | undefined | Optional controlled open state. |
| defaultPeeled | boolean | no | false | Initial open state when uncontrolled. |
| onPeel | function | no | undefined | Called with the requested open state. |
| frontBackground | string | no | "#ddd2be" | Front face background. |
| backBackground | string | no | "#62536e" | Back face background. |
| frontColor | string | no | "#302b28" | Front face and trigger text colour. |
| backColor | string | no | "#f7f0ff" | Back face and trigger text colour. |
| undersideColor | string | no | "#f3ead7" | Colour of the lifted paper underside. |
| curlRadius | number | no | 55 | Curl depth in pixels, capped to fit the card. |
| duration | number | no | 1400 | Duration of a full peel in milliseconds. Reduced-motion users switch faces without animation. |
| peelSize | number | no | 65 | Fold size in pixels, clamped from 24 to 120. |
| minHeight | number \| string | no | 300 | Minimum height in pixels or a CSS length. The component can fill a taller parent. |
| borderRadius | number | no | 16 | Container corner radius in pixels. |
| frontLabel | string | no | "Peel" | Button label to reveal the back. |
| backLabel | string | no | "Return" | Button label to restore the front. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
