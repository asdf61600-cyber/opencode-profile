# Segmented Control

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/segmented-control
- **Source paths:** react `/ui-components/primitives/segmented-control/SegmentedControl.js` · css `/ui-components/primitives/segmented-control/SegmentedControl.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A softly raised selection glides between compact, tactile options.

A softly raised selection glides between compact, tactile options. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "items": [
    {
      "value": "day",
      "label": "Day"
    },
    {
      "value": "week",
      "label": "Week"
    },
    {
      "value": "month",
      "label": "Month"
    }
  ],
  "defaultValue": "week",
  "label": "Calendar view",
  "accentColor": "#e4d7ed",
  "background": "#28202f"
}
```

## Usage example

```jsx
import SegmentedControl from "./SegmentedControl";

export default function Example() {
  return (
    <SegmentedControl
      items={[{"value":"day","label":"Day"},{"value":"week","label":"Week"},{"value":"month","label":"Month"}]}
      defaultValue="week"
      label="Calendar view"
      accentColor="#e4d7ed"
      background="#28202f"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { value, label, icon?, disabled? }. Use unique string values. Icons accept React nodes. |
| value | string | no | undefined | Optional controlled selected value. |
| defaultValue | string | no | undefined | Initial uncontrolled selection; otherwise the first enabled item is selected. |
| onValueChange | function | no | undefined | Called with the selected value. |
| label | string | no | "Choose an option" | Accessible label for the radio group. |
| accentColor | string | no | "#e4d7ed" | Selected surface colour. |
| background | string | no | "#211b27" | Track background colour. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
