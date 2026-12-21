# Number Stepper

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/number-stepper
- **Source paths:** react `/ui-components/primitives/number-stepper/NumberStepper.js` · css `/ui-components/primitives/number-stepper/NumberStepper.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Recessed numbers and tactile keys make a small control feel substantial.

Recessed numbers and tactile keys make a small control feel substantial. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

## Demo props

```json
{
  "defaultValue": 3,
  "min": 0,
  "max": 12,
  "step": 1,
  "label": "EDITION SIZE",
  "color": "#e7c9a6",
  "background": "#27221e",
  "disabled": false
}
```

## Usage example

```jsx
import NumberStepper from "./NumberStepper";

export default function Example() {
  return (
    <NumberStepper
      defaultValue={3}
      min={0}
      max={12}
      step={1}
      label="EDITION SIZE"
      color="#e7c9a6"
      background="#27221e"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | number | no | undefined | Optional controlled numeric value. |
| defaultValue | number | no | 1 | Initial value when uncontrolled. |
| onValueChange | function | no | undefined | Called with the clamped numeric value after a change. |
| min | number | no | 0 | Inclusive lower bound. |
| max | number | no | 99 | Inclusive upper bound, clamped to at least min. |
| step | number | no | 1 | Positive increment; invalid steps use one. |
| label | string | no | "Quantity" | Visible and accessible label. |
| disabled | boolean | no | false | Disable all input. |
| color | string | no | "#e7c9a6" | Text and focus colour. |
| background | string | no | "#27221e" | Control surface colour. |
| decreaseLabel | string | no | "Decrease" | Accessible minus button label. |
| increaseLabel | string | no | "Increase" | Accessible plus button label. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
