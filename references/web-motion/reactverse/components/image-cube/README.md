# Image Cube

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/image-cube
- **Source paths:** react `/ui-components/primitives/image-cube/ImageCube.js` · css `/ui-components/primitives/image-cube/ImageCube.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A four-sided image cube turns with a weighted 3D transition.

A four-sided image cube turns with a weighted 3D transition. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "items": [
    {
      "id": "fold",
      "title": "Fold study",
      "alt": "Folded blue sculpture on warm stone",
      "image": "$14"
    },
    {
      "id": "ribs",
      "title": "Rhythm in clay",
      "alt": "A ribbed ceramic form in soft amber light",
      "image": "$15"
    },
    {
      "id": "portal",
      "title": "Quiet geometry",
      "alt": "A circular pale sun above terracotta architectural steps",
      "image": "$16"
    },
    {
      "id": "balance",
      "title": "Weight & balance",
      "alt": "Two rounded stone forms balanced in a blue studio",
      "image": "$17"
    }
  ],
  "size": 250,
  "duration": 800,
  "label": "Sculpture studies",
  "previousLabel": "Previous artwork",
  "nextLabel": "Next artwork"
}
```

## Usage example

```jsx
import ImageCube from "./ImageCube";

export default function Example() {
  return (
    <ImageCube
      items={[{"id":"fold","title":"Fold study","alt":"Folded blue sculpture on warm stone","image":"$14"},{"id":"ribs","title":"Rhythm in clay","alt":"A ribbed ceramic form in soft amber light","image":"$15"},{"id":"portal","title":"Quiet geometry","alt":"A circular pale sun above terracotta architectural steps","image":"$16"},{"id":"balance","title":"Weight & balance","alt":"Two rounded stone forms balanced in a blue studio","image":"$17"}]}
      size={250}
      duration={800}
      label="Sculpture studies"
      previousLabel="Previous artwork"
      nextLabel="Next artwork"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Up to four { id?, image, title?, alt? } faces. Supply image URLs; extra items are ignored. |
| defaultIndex | number | no | 0 | Initially visible image index. |
| onIndexChange | function | no | undefined | Called with the new zero-based image index. |
| size | number | no | 260 | Preferred cube edge in pixels, capped to 65% of the container. |
| duration | number | no | 800 | Rotation transition duration in milliseconds. |
| label | string | no | "Image cube" | Accessible gallery label. |
| previousLabel | string | no | "Previous image" | Accessible label for the previous button. |
| nextLabel | string | no | "Next image" | Accessible label for the next button. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
