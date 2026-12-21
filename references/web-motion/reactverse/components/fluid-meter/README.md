# Fluid Meter

- **Category:** Feedback
- **Tags:** Feedback, React, Animation
- **Page:** https://reactverse.dev/components/fluid-meter
- **Source paths:** react `/ui-components/primitives/fluid-meter/FluidMeter.js` · css `/ui-components/primitives/fluid-meter/FluidMeter.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A circular gauge fills with two gently moving layers of liquid.

A circular gauge fills with two gently moving layers of liquid. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "value": 64,
  "min": 0,
  "max": 100,
  "label": "Capacity",
  "color": "#7fa6c0",
  "background": "#192530",
  "size": 230,
  "speed": 5
}
```

## Usage example

```jsx
import FluidMeter from "./FluidMeter";

export default function Example() {
  return (
    <FluidMeter
      value={64}
      min={0}
      max={100}
      label="Capacity"
      color="#7fa6c0"
      background="#192530"
      size={230}
      speed={5}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | number | no | 0 | Current numeric value, clamped to the configured range. |
| min | number | no | 0 | Minimum range value. |
| max | number | no | 100 | Maximum range value, constrained to exceed min. |
| label | string | no | "" | Visible and accessible meter label. |
| valueLabel | string | no | undefined | Optional formatted value to display instead of a computed percentage. |
| color | string | no | "#8aacc6" | Liquid colour. |
| background | string | no | "#19222d" | Unfilled tank colour. |
| size | number | no | 220 | Preferred diameter in pixels, capped to container width. |
| speed | number | no | 5 | Wave duration in seconds. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
