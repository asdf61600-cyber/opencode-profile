# Swatch Picker

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/swatch-picker
- **Source paths:** react `/ui-components/primitives/swatch-picker/SwatchPicker.js` · css `/ui-components/primitives/swatch-picker/SwatchPicker.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Tactile colour tiles lift into selection with a small checkmark.

Tactile colour tiles lift into selection with a small checkmark. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "items": [
    {
      "value": "clay",
      "label": "Clay",
      "color": "#bd8b75"
    },
    {
      "value": "linen",
      "label": "Linen",
      "color": "#ded0b8"
    },
    {
      "value": "moss",
      "label": "Moss",
      "color": "#929b83"
    },
    {
      "value": "ink",
      "label": "Ink",
      "color": "#637483"
    },
    {
      "value": "lilac",
      "label": "Lilac",
      "color": "#b5a1c7"
    }
  ],
  "defaultValue": "clay",
  "label": "Choose your finish",
  "size": 48
}
```

## Usage example

```jsx
import SwatchPicker from "./SwatchPicker";

export default function Example() {
  return (
    <SwatchPicker
      items={[{"value":"clay","label":"Clay","color":"#bd8b75"},{"value":"linen","label":"Linen","color":"#ded0b8"},{"value":"moss","label":"Moss","color":"#929b83"},{"value":"ink","label":"Ink","color":"#637483"},{"value":"lilac","label":"Lilac","color":"#b5a1c7"}]}
      defaultValue="clay"
      label="Choose your finish"
      size={48}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { value, label, color, disabled? }. Values must be unique strings. |
| value | string | no | undefined | Optional controlled selected value. |
| defaultValue | string | no | undefined | Initial uncontrolled value; otherwise the first enabled item is selected. |
| onValueChange | function | no | undefined | Called with the selected value. |
| label | string | no | "Choose a colour" | Visible legend and accessible group label. |
| size | number | no | 48 | Swatch edge length in pixels, clamped to at least 28. Tiles wrap in narrow containers. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
