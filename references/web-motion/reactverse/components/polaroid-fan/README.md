# Polaroid Fan

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/polaroid-fan
- **Source paths:** react `/ui-components/primitives/polaroid-fan/PolaroidFan.js` · css `/ui-components/primitives/polaroid-fan/PolaroidFan.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A fan of paper photographs lifts into focus.

A fan of paper photographs lifts into focus. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "items": [
    {
      "id": "arch",
      "title": "Blue hour",
      "description": "Light / Architecture",
      "image": "$14",
      "alt": "Sculptural blue arches framing a pale gold sphere"
    },
    {
      "id": "chrome",
      "title": "Liquid metal",
      "description": "Material / Reflection",
      "image": "$15",
      "alt": "A polished silver loop against charcoal"
    },
    {
      "id": "coral",
      "title": "Warm geometry",
      "description": "Form / Colour",
      "image": "$16",
      "alt": "Nested terracotta arches and a pale sun"
    }
  ],
  "defaultIndex": 1,
  "cardWidth": 190,
  "spread": 64,
  "rotation": 14,
  "paperColor": "#eee6d9",
  "inkColor": "#473d3b",
  "height": 360
}
```

## Usage example

```jsx
import PolaroidFan from "./PolaroidFan";

export default function Example() {
  return (
    <PolaroidFan
      items={[{"id":"arch","title":"Blue hour","description":"Light / Architecture","image":"$14","alt":"Sculptural blue arches framing a pale gold sphere"},{"id":"chrome","title":"Liquid metal","description":"Material / Reflection","image":"$15","alt":"A polished silver loop against charcoal"},{"id":"coral","title":"Warm geometry","description":"Form / Colour","image":"$16","alt":"Nested terracotta arches and a pale sun"}]}
      defaultIndex={1}
      cardWidth={190}
      spread={64}
      rotation={14}
      paperColor="#eee6d9"
      inkColor="#473d3b"
      height={360}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, image, title?, alt? }. Empty arrays render nothing. |
| activeIndex | number | no | undefined | Optional controlled selected photo index. |
| defaultIndex | number | no | 0 | Initial selected photo index. |
| onIndexChange | function | no | undefined | Called when a photo gains pointer or keyboard focus. |
| onSelect | function | no | undefined | Called with (item, index) when a photo is activated. |
| cardWidth | number | no | 180 | Preferred paper width in pixels, capped to 55% of the container. |
| spread | number | no | 42 | Horizontal distance between adjacent photographs in pixels. |
| rotation | number | no | 12 | Rotation step between photographs in degrees. |
| paperColor | string | no | "#eee6d9" | Paper border background. |
| inkColor | string | no | "#473d3b" | Caption text colour. |
| height | number \| string | no | 360 | Height of the fan viewport in pixels or a CSS length. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
