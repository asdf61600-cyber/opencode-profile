# Range Dial

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/range-dial
- **Source paths:** react `/ui-components/primitives/range-dial/RangeDial.js` · css `/ui-components/primitives/range-dial/RangeDial.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A precision rotary control with an illuminated arc and fine ticks.

A precision rotary control with an illuminated arc and fine ticks. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "defaultValue": 68,
  "min": 0,
  "max": 100,
  "step": 1,
  "unit": "%",
  "label": "Intensity",
  "size": 260,
  "accentColor": "#d4baf1",
  "trackColor": "#ffffff16",
  "disabled": false
}
```

## Usage example

```jsx
import RangeDial from "./RangeDial";

export default function Example() {
  return (
    <RangeDial
      defaultValue={68}
      min={0}
      max={100}
      step={1}
      unit="%"
      label="Intensity"
      size={260}
      accentColor="#d4baf1"
      trackColor="#ffffff16"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | number | no | undefined | Optional controlled numeric value. |
| defaultValue | number | no | 50 | Initial value when uncontrolled. |
| onChange | function | no | undefined | Called with the new numeric value after pointer or keyboard input. |
| min | number | no | 0 | Minimum value. |
| max | number | no | 100 | Maximum value. Values at or below min disable interaction. |
| step | number | no | 1 | Value increment for pointer and native keyboard input. |
| unit | string | no | "" | Suffix shown after the value. |
| label | string | no | "" | Visible and accessible control label. |
| size | number | no | 240 | Preferred dial diameter in pixels, capped to container width. |
| accentColor | string | no | "#d4baf1" | Filled arc, ticks, and handle colour. |
| trackColor | string | no | "#ffffff16" | Unfilled arc and tick colour. |
| disabled | boolean | no | false | Disable pointer and keyboard input. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
