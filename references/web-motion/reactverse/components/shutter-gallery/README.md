# Shutter Gallery

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/shutter-gallery
- **Source paths:** react `/ui-components/primitives/shutter-gallery/ShutterGallery.js` · css `/ui-components/primitives/shutter-gallery/ShutterGallery.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Images reveal in staggered vertical strips.

Images reveal in staggered vertical strips. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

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
    },
    {
      "id": "mint",
      "title": "Quiet circles",
      "description": "Balance / Nature",
      "image": "$17",
      "alt": "Concentric green circles above an abstract landscape"
    }
  ],
  "defaultIndex": 0,
  "strips": 7,
  "duration": 800,
  "stagger": 60,
  "height": 420,
  "borderRadius": 14,
  "label": "Material studies"
}
```

## Usage example

```jsx
import ShutterGallery from "./ShutterGallery";

export default function Example() {
  return (
    <ShutterGallery
      items={[{"id":"arch","title":"Blue hour","description":"Light / Architecture","image":"$14","alt":"Sculptural blue arches framing a pale gold sphere"},{"id":"chrome","title":"Liquid metal","description":"Material / Reflection","image":"$15","alt":"A polished silver loop against charcoal"},{"id":"coral","title":"Warm geometry","description":"Form / Colour","image":"$16","alt":"Nested terracotta arches and a pale sun"},{"id":"mint","title":"Quiet circles","description":"Balance / Nature","image":"$17","alt":"Concentric green circles above an abstract landscape"}]}
      defaultIndex={0}
      strips={7}
      duration={800}
      stagger={60}
      height={420}
      borderRadius={14}
      label="Material studies"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, image, title?, description?, alt? }. Empty arrays render nothing. |
| defaultIndex | number | no | 0 | Initial image index. |
| onIndexChange | function | no | undefined | Called with the new image index after navigation. |
| strips | number | no | 7 | Number of vertical shutters, from 2 to 20. |
| duration | number | no | 800 | Duration of each shutter reveal in milliseconds. |
| stagger | number | no | 60 | Delay between shutters in milliseconds. |
| height | number \| string | no | 400 | Container height in pixels or a CSS length. |
| borderRadius | number | no | 14 | Corner radius in pixels. |
| label | string | no | "Image gallery" | Accessible gallery and navigation label. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
