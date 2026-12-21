# Lightbox Gallery

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/lightbox-gallery
- **Source paths:** react `/ui-components/primitives/lightbox-gallery/LightboxGallery.js` · css `/ui-components/primitives/lightbox-gallery/LightboxGallery.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> An editorial image grid opens into a focused, keyboard-accessible viewing room.

An editorial image grid opens into a focused, keyboard-accessible viewing room. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "items": [
    {
      "id": "fold",
      "src": "$15",
      "alt": "Folded blue sculpture on warm stone",
      "caption": "Fold study"
    },
    {
      "id": "ribs",
      "src": "$16",
      "alt": "A ribbed ceramic form in soft amber light",
      "caption": "Rhythm in clay"
    },
    {
      "id": "portal",
      "src": "$17",
      "alt": "A circular pale sun above terracotta architectural steps",
      "caption": "Quiet geometry"
    }
  ],
  "columns": 3,
  "gap": 10,
  "radius": 8,
  "color": "#d6bb9c",
  "label": "Material studies",
  "closeLabel": "Close gallery",
  "previousLabel": "Previous image",
  "nextLabel": "Next image"
}
```

## Usage example

```jsx
import LightboxGallery from "./LightboxGallery";

export default function Example() {
  return (
    <LightboxGallery
      items={[{"id":"fold","src":"$15","alt":"Folded blue sculpture on warm stone","caption":"Fold study"},{"id":"ribs","src":"$16","alt":"A ribbed ceramic form in soft amber light","caption":"Rhythm in clay"},{"id":"portal","src":"$17","alt":"A circular pale sun above terracotta architectural steps","caption":"Quiet geometry"}]}
      columns={3}
      gap={10}
      radius={8}
      color="#d6bb9c"
      label="Material studies"
      closeLabel="Close gallery"
      previousLabel="Previous image"
      nextLabel="Next image"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | Array<{ id?, src, alt?, label?, caption? }> | no | [] | Images with accessible descriptions and optional captions. |
| columns | number | no | 3 | Number of grid columns, from 1 to 6. |
| gap | number | no | 10 | Grid spacing in pixels. |
| radius | number | no | 8 | Thumbnail corner radius. |
| color | string | no | "#d6bb9c" | Focus outline colour. |
| label | string | no | "Image collection" | Accessible grid and dialog label. |
| closeLabel | string | no | "Close gallery" | Close button label. |
| previousLabel | string | no | "Previous image" | Previous-image button label. |
| nextLabel | string | no | "Next image" | Next-image button label. |
| onIndexChange | function | no | undefined | Receives the image index on opening or navigation. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
