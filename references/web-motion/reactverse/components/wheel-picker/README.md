# Wheel Picker

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/wheel-picker
- **Source paths:** react `/ui-components/primitives/wheel-picker/WheelPicker.js` · css `/ui-components/primitives/wheel-picker/WheelPicker.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A cylindrical list settles into a softly framed selection.

A cylindrical list settles into a softly framed selection. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "items": [
    {
      "value": "paper",
      "label": "Paper"
    },
    {
      "value": "linen",
      "label": "Linen"
    },
    {
      "value": "clay",
      "label": "Clay"
    },
    {
      "value": "stone",
      "label": "Stone"
    },
    {
      "value": "glass",
      "label": "Glass"
    },
    {
      "value": "metal",
      "label": "Metal"
    },
    {
      "value": "ink",
      "label": "Ink"
    }
  ],
  "defaultValue": "stone",
  "label": "Select a material",
  "itemHeight": 48,
  "accentColor": "#e1cee9",
  "background": "#1c1821"
}
```

## Usage example

```jsx
import WheelPicker from "./WheelPicker";

export default function Example() {
  return (
    <WheelPicker
      items={[{"value":"paper","label":"Paper"},{"value":"linen","label":"Linen"},{"value":"clay","label":"Clay"},{"value":"stone","label":"Stone"},{"value":"glass","label":"Glass"},{"value":"metal","label":"Metal"},{"value":"ink","label":"Ink"}]}
      defaultValue="stone"
      label="Select a material"
      itemHeight={48}
      accentColor="#e1cee9"
      background="#1c1821"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { value, label, disabled? }. Use unique string values. |
| value | string | no | undefined | Optional controlled selected value. |
| defaultValue | string | no | undefined | Initial uncontrolled value; otherwise select the first enabled item. |
| onValueChange | function | no | undefined | Called with the requested selected value. |
| label | string | no | "Choose an option" | Accessible group label and prefix for previous/next control labels. |
| itemHeight | number | no | 48 | Row height in pixels, clamped to at least 30. |
| accentColor | string | no | "#dec8eb" | Text, selection band, and focus colour. |
| background | string | no | "#1c1821" | Wheel surface colour. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
