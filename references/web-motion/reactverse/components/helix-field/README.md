# Helix Field

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/helix-field
- **Source paths:** react `/ui-components/primitives/helix-field/HelixField.js` · css `/ui-components/primitives/helix-field/HelixField.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Two strands of shaded particles rotate around fine connecting rungs.

Two strands of shaded particles rotate around fine connecting rungs. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "color": "#c7b5dd",
  "secondaryColor": "#d3bc95",
  "background": "#181923",
  "strands": 34,
  "speed": 0.5,
  "paused": false,
  "height": 420
}
```

## Usage example

```jsx
import HelixField from "./HelixField";

export default function Example() {
  return (
    <HelixField
      color="#c7b5dd"
      secondaryColor="#d3bc95"
      background="#181923"
      strands={34}
      speed={0.5}
      paused={false}
      height={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#c7b5dd" | First strand and rung colour. |
| secondaryColor | string | no | "#d3bc95" | Second strand colour. |
| background | string | no | "#181923" | Canvas background. |
| strands | number | no | 34 | Number of connected particle pairs, from 12 to 70. |
| speed | number | no | 0.5 | Angular speed in radians per second. |
| children | ReactNode | no | undefined | Optional foreground content. |
| height | number \| string | no | 420 | Reserved height of the effect. |
| paused | boolean | no | false | Pause the decorative animation. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
