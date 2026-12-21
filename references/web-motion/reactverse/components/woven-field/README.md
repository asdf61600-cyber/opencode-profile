# Woven Field

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/woven-field
- **Source paths:** react `/ui-components/primitives/woven-field/WovenField.js` · css `/ui-components/primitives/woven-field/WovenField.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Interlaced metallic ribbons drift across a softly shaded weave.

Interlaced metallic ribbons drift across a softly shaded weave. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

## Demo props

```json
{
  "color": "#a39078",
  "background": "#181612",
  "scale": 1,
  "angle": -30,
  "speed": 40,
  "paused": false,
  "minHeight": 400,
  "children": "Woven in light.",
  "style": {
    "fontSize": 44,
    "color": "#f1e3d1",
    "letterSpacing": "-.05em"
  }
}
```

## Usage example

```jsx
import WovenField from "./WovenField";

export default function Example() {
  return (
    <WovenField
      color="#a39078"
      background="#181612"
      scale={1}
      angle={-30}
      speed={40}
      paused={false}
      minHeight={400}
      children="Woven in light."
      style={{"fontSize":44,"color":"#f1e3d1","letterSpacing":"-.05em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#a39078" | Ribbon colour. |
| background | string | no | "#181612" | Background colour. |
| scale | number | no | 1 | Scale of the woven pattern, at least 0.3. |
| angle | number | no | -30 | Angle of the fabric in degrees. |
| speed | number | no | 40 | Animation duration in seconds. |
| paused | boolean | no | false | Pause decorative motion. |
| minHeight | number \| string | no | 360 | Minimum height of the bounded background. |
| children | ReactNode | no | undefined | Your foreground content. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
