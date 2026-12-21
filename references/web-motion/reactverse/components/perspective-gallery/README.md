# Perspective Gallery

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/perspective-gallery
- **Source paths:** react `/ui-components/primitives/perspective-gallery/PerspectiveGallery.js` · css `/ui-components/primitives/perspective-gallery/PerspectiveGallery.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Angled image panels turn toward you as a selected photograph opens.

Angled image panels turn toward you as a selected photograph opens. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "items": [
    {
      "id": "fold",
      "title": "Fold study",
      "alt": "Folded blue sculpture on warm stone",
      "image": "$15"
    },
    {
      "id": "ribs",
      "title": "Rhythm in clay",
      "alt": "A ribbed ceramic form in soft amber light",
      "image": "$16"
    },
    {
      "id": "portal",
      "title": "Quiet geometry",
      "alt": "A circular pale sun above terracotta architectural steps",
      "image": "$17"
    }
  ],
  "defaultIndex": 1,
  "tilt": 48,
  "gap": 12,
  "height": 380,
  "label": "Material studies"
}
```

## Usage example

```jsx
import PerspectiveGallery from "./PerspectiveGallery";

export default function Example() {
  return (
    <PerspectiveGallery
      items={[{"id":"fold","title":"Fold study","alt":"Folded blue sculpture on warm stone","image":"$15"},{"id":"ribs","title":"Rhythm in clay","alt":"A ribbed ceramic form in soft amber light","image":"$16"},{"id":"portal","title":"Quiet geometry","alt":"A circular pale sun above terracotta architectural steps","image":"$17"}]}
      defaultIndex={1}
      tilt={48}
      gap={12}
      height={380}
      label="Material studies"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id?, image, title?, alt? }. Image URLs and captions belong to the caller. |
| activeIndex | number | no | undefined | Optional controlled selected index. |
| defaultIndex | number | no | 0 | Initial selected index when uncontrolled. |
| onIndexChange | function | no | undefined | Called with the selected index. |
| tilt | number | no | 48 | Angle of the panels beside the selected image in degrees. |
| gap | number | no | 18 | Space between panels in pixels. |
| height | number \| string | no | 330 | Gallery height in pixels or a CSS length. |
| label | string | no | "Image gallery" | Accessible gallery group label. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
