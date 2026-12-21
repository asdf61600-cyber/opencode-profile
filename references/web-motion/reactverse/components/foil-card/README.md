# Foil Card

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/foil-card
- **Source paths:** react `/ui-components/primitives/foil-card/FoilCard.js` · css `/ui-components/primitives/foil-card/FoilCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Fine metallic grooves catch a shifting iridescent pointer highlight.

Fine metallic grooves catch a shifting iridescent pointer highlight. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "children": "Objects of\nquiet distinction.",
  "color": "#c2b6e5",
  "background": "#222027",
  "radius": 22,
  "strength": 12,
  "eyebrow": "COLLECTED / EDITION 009",
  "footer": "A study in light and material"
}
```

## Usage example

```jsx
import FoilCard from "./FoilCard";

export default function Example() {
  return (
    <FoilCard
      children="Objects of\nquiet distinction."
      color="#c2b6e5"
      background="#222027"
      radius={22}
      strength={12}
      eyebrow="COLLECTED / EDITION 009"
      footer="A study in light and material"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Your card content, including nested markup. |
| footer | ReactNode | no | undefined | Optional footer content supplied by the caller. |
| eyebrow | ReactNode | no | undefined | Optional eyebrow content supplied by the caller. |
| color | string | no | "#c2b6e5" | Edge tint of the metallic card. |
| background | string | no | "#222027" | Base surface colour. |
| radius | number | no | 22 | Corner radius in pixels. |
| strength | number | no | 12 | Maximum pointer tilt range in degrees. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
