# Notched Card

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/notched-card
- **Source paths:** react `/ui-components/primitives/notched-card/NotchedCard.js` · css `/ui-components/primitives/notched-card/NotchedCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A precision-cut card with chamfered corners and a folded accent.

A precision-cut card with chamfered corners and a folded accent. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

## Demo props

```json
{
  "eyebrow": "FIELD NOTES / 004",
  "children": "Objects with\na point of view.",
  "footer": "An ongoing collection",
  "accent": "#dfb081",
  "background": "#29221c",
  "color": "#eee0ce",
  "notch": 28,
  "style": {
    "fontSize": 35
  }
}
```

## Usage example

```jsx
import NotchedCard from "./NotchedCard";

export default function Example() {
  return (
    <NotchedCard
      eyebrow="FIELD NOTES / 004"
      children="Objects with\na point of view."
      footer="An ongoing collection"
      accent="#dfb081"
      background="#29221c"
      color="#eee0ce"
      notch={28}
      style={{"fontSize":35}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Your main card content. |
| eyebrow | ReactNode | no | undefined | Optional small label above the content. |
| footer | ReactNode | no | undefined | Optional footer content below the divider. |
| accent | string | no | "#dbad81" | Fold and detail colour. |
| background | string | no | "#24201d" | Card surface colour. |
| color | string | no | "#f1e5d6" | Text colour. |
| notch | number | no | 25 | Corner cut in pixels, clamped to 0–60. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
