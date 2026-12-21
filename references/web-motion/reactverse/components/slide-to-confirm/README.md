# Slide to Confirm

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/slide-to-confirm
- **Source paths:** react `/ui-components/primitives/slide-to-confirm/SlideToConfirm.js` · css `/ui-components/primitives/slide-to-confirm/SlideToConfirm.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Drag a tactile handle across its track to confirm an action.

Drag a tactile handle across its track to confirm an action. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "label": "Slide to unlock",
  "completedLabel": "Unlocked",
  "threshold": 0.9,
  "resetAfter": 2500,
  "accentColor": "#d5bee6",
  "background": "#27212e",
  "disabled": false
}
```

## Usage example

```jsx
import SlideToConfirm from "./SlideToConfirm";

export default function Example() {
  return (
    <SlideToConfirm
      label="Slide to unlock"
      completedLabel="Unlocked"
      threshold={0.9}
      resetAfter={2500}
      accentColor="#d5bee6"
      background="#27212e"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| label | string | no | "Slide to confirm" | Accessible action label and visible instruction. |
| completedLabel | string | no | "Confirmed" | Visible and announced confirmation label. |
| onConfirm | function | no | undefined | Called once after releasing the handle beyond the threshold, or native keyboard activation. |
| threshold | number | no | 0.9 | Required travel as a fraction from 0.5 to 1. |
| resetAfter | number | no | 2500 | Delay before permitting another confirmation, in milliseconds. Zero keeps the completed state. |
| accentColor | string | no | "#d5bee6" | Handle and progress fill colour. |
| background | string | no | "#27212e" | Track background. |
| disabled | boolean | no | false | Disable pointer and keyboard confirmation. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
