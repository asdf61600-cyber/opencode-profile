# Constellation Rating

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/constellation-rating
- **Source paths:** react `/ui-components/primitives/constellation-rating/ConstellationRating.js` · css `/ui-components/primitives/constellation-rating/ConstellationRating.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Faceted stars lift into selection with a small marker beneath the chosen rating.

Faceted stars lift into selection with a small marker beneath the chosen rating. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "defaultValue": 3,
  "count": 5,
  "color": "#d8b77e",
  "label": "How did it feel?",
  "disabled": false
}
```

## Usage example

```jsx
import ConstellationRating from "./ConstellationRating";

export default function Example() {
  return (
    <ConstellationRating
      defaultValue={3}
      count={5}
      color="#d8b77e"
      label="How did it feel?"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | number | no | undefined | Controlled rating. |
| defaultValue | number | no | 0 | Initial rating, with zero meaning no selection. |
| onValueChange | function | no | undefined | Receives the selected rating from one through count. |
| count | number | no | 5 | Maximum rating, from 1 to 10. |
| color | string | no | "#d8b77e" | Selected star colour. |
| label | string | no | "Rating" | Visible group label. |
| formatLabel | function | no | undefined | Receives a rating and maximum to create a localised radio label. |
| disabled | boolean | no | false | Disable all rating options. |
| name | string | no | undefined | Optional radio group name for form submission. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
