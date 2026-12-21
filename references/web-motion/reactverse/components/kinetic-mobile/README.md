# Kinetic Mobile

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/kinetic-mobile
- **Source paths:** react `/ui-components/primitives/kinetic-mobile/KineticMobile.js` · css `/ui-components/primitives/kinetic-mobile/KineticMobile.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Suspended discs, rings and counterweights sway on fine connecting rods.

Suspended discs, rings and counterweights sway on fine connecting rods. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "color": "#d8ad83",
  "secondaryColor": "#919ebc",
  "lineColor": "#a69b8e",
  "background": "#211e20",
  "speed": 8,
  "paused": false,
  "height": 420
}
```

## Usage example

```jsx
import KineticMobile from "./KineticMobile";

export default function Example() {
  return (
    <KineticMobile
      color="#d8ad83"
      secondaryColor="#919ebc"
      lineColor="#a69b8e"
      background="#211e20"
      speed={8}
      paused={false}
      height={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#d8ad83" | Disc and ring colour. |
| secondaryColor | string | no | "#919ebc" | Lower counterweight colour. |
| lineColor | string | no | "#a69b8e" | Connecting rod colour. |
| background | string | no | "#211e20" | Background surface. |
| speed | number | no | 8 | Base sway cycle in seconds. |
| paused | boolean | no | false | Pause all suspended shapes. |
| height | number \| string | no | 420 | Reserved height of the sculpture. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
