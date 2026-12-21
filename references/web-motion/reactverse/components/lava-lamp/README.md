# Lava Lamp

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/lava-lamp
- **Source paths:** react `/ui-components/primitives/lava-lamp/LavaLamp.js` · css `/ui-components/primitives/lava-lamp/LavaLamp.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Warm liquid forms merge and drift inside a softly lit glass lamp.

Warm liquid forms merge and drift inside a softly lit glass lamp. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "color": "#d79c79",
  "liquidColor": "#37273d",
  "background": "#1d1921",
  "speed": 12,
  "paused": false,
  "height": 420
}
```

## Usage example

```jsx
import LavaLamp from "./LavaLamp";

export default function Example() {
  return (
    <LavaLamp
      color="#d79c79"
      liquidColor="#37273d"
      background="#1d1921"
      speed={12}
      paused={false}
      height={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#d79c79" | Colour of the merging forms. |
| liquidColor | string | no | "#37273d" | Colour inside the glass. |
| background | string | no | "#1d1921" | Background surface. |
| speed | number | no | 12 | Duration of each rise or fall in seconds. |
| paused | boolean | no | false | Pause the motion. |
| height | number \| string | no | 420 | Reserved height of the illustration. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
