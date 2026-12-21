# Rolodex Gallery

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/rolodex-gallery
- **Source paths:** react `/ui-components/primitives/rolodex-gallery/RolodexGallery.js` · css `/ui-components/primitives/rolodex-gallery/RolodexGallery.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A tactile card file cycles through your images in a layered 3D stack.

A tactile card file cycles through your images in a layered 3D stack. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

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
  "defaultIndex": 0,
  "width": 340,
  "height": 300,
  "color": "#d9cbb6",
  "inkColor": "#30271f",
  "duration": 650,
  "label": "Sculpture studies",
  "previousLabel": "Previous image",
  "nextLabel": "Next image"
}
```

## Usage example

```jsx
import RolodexGallery from "./RolodexGallery";

export default function Example() {
  return (
    <RolodexGallery
      items={[{"id":"fold","title":"Fold study","alt":"Folded blue sculpture on warm stone","image":"$14"},{"id":"ribs","title":"Rhythm in clay","alt":"A ribbed ceramic form in soft amber light","image":"$15"},{"id":"portal","title":"Quiet geometry","alt":"A circular pale sun above terracotta architectural steps","image":"$16"},{"id":"balance","title":"Weight & balance","alt":"Two rounded stone forms balanced in a blue studio","image":"$17"}]}
      defaultIndex={0}
      width={340}
      height={300}
      color="#d9cbb6"
      inkColor="#30271f"
      duration={650}
      label="Sculpture studies"
      previousLabel="Previous image"
      nextLabel="Next image"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | Array<{ id?, image, alt?, title? }> | no | [] | Your image cards. An empty collection renders nothing. |
| activeIndex | number | no | undefined | Optional controlled selected index, wrapped to the collection length. |
| defaultIndex | number | no | 0 | Initial selected index when uncontrolled. |
| onIndexChange | function | no | undefined | Called with the selected index and item. |
| width | number \| string | no | 360 | Gallery width, capped to the parent width. |
| height | number | no | 320 | Deck height in pixels, at least 160. |
| color | string | no | "#d9cbb6" | Card paper and navigation colour. |
| inkColor | string | no | "#30271f" | Card caption colour. |
| duration | number | no | 650 | Card transition duration in milliseconds. |
| label | string | no | "Image card file" | Accessible gallery name. |
| previousLabel | string | no | "Previous image" | Accessible previous button label. |
| nextLabel | string | no | "Next image" | Accessible next button label. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
