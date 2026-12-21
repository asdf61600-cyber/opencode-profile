# Elastic Slider

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/elastic-slider
- **Source paths:** react `/ui-components/primitives/elastic-slider/ElasticSlider.js` · css `/ui-components/primitives/elastic-slider/ElasticSlider.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A range slider with a flexible track and a soft spring return.

A range slider with a flexible track and a soft spring return. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "defaultValue": 64,
  "min": 0,
  "max": 100,
  "step": 1,
  "label": "Volume",
  "unit": "%",
  "accentColor": "#dcc5f2",
  "trackColor": "#ffffff24",
  "elasticity": 0.35,
  "showValue": true,
  "disabled": false
}
```

## Usage example

```jsx
import ElasticSlider from "./ElasticSlider";

export default function Example() {
  return (
    <ElasticSlider
      defaultValue={64}
      min={0}
      max={100}
      step={1}
      label="Volume"
      unit="%"
      accentColor="#dcc5f2"
      trackColor="#ffffff24"
      elasticity={0.35}
      showValue={true}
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
| onChange | function | no | undefined | Called with the new numeric value. Native range keyboard controls are supported. |
| min | number | no | 0 | Minimum value. |
| max | number | no | 100 | Maximum value. A max at or below min disables the slider. |
| step | number | no | 1 | Native range step size. |
| label | string | no | "" | Visible and accessible field label. |
| unit | string | no | "" | Suffix shown with the current value. |
| accentColor | string | no | "#d6c4f2" | Filled track and thumb colour. |
| trackColor | string | no | "#ffffff24" | Unfilled track colour. |
| elasticity | number | no | 0.35 | Vertical drag multiplier, with displacement capped at 18 pixels. |
| showValue | boolean | no | true | Display the current value beside the label. |
| disabled | boolean | no | false | Disable user input. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
