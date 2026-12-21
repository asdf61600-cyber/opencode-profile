# Contact Sheet

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/contact-sheet
- **Source paths:** react `/ui-components/primitives/contact-sheet/ContactSheet.js` · css `/ui-components/primitives/contact-sheet/ContactSheet.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A framed image gallery with numbered photographic thumbnails.

A framed image gallery with numbered photographic thumbnails. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "items": [
    {
      "id": "fold",
      "src": "$14",
      "alt": "Folded blue sculpture on warm stone",
      "caption": "Fold study"
    },
    {
      "id": "ribs",
      "src": "$15",
      "alt": "A ribbed ceramic form in soft amber light",
      "caption": "Rhythm in clay"
    },
    {
      "id": "portal",
      "src": "$16",
      "alt": "A circular pale sun above terracotta architectural steps",
      "caption": "Quiet geometry"
    },
    {
      "id": "balance",
      "src": "$17",
      "alt": "Two rounded stone forms balanced in a blue studio",
      "caption": "Weight & balance"
    }
  ],
  "defaultIndex": 0,
  "accentColor": "#d5a76c",
  "aspectRatio": "4 / 3",
  "label": "Sculpture studies"
}
```

## Usage example

```jsx
import ContactSheet from "./ContactSheet";

export default function Example() {
  return (
    <ContactSheet
      items={[{"id":"fold","src":"$14","alt":"Folded blue sculpture on warm stone","caption":"Fold study"},{"id":"ribs","src":"$15","alt":"A ribbed ceramic form in soft amber light","caption":"Rhythm in clay"},{"id":"portal","src":"$16","alt":"A circular pale sun above terracotta architectural steps","caption":"Quiet geometry"},{"id":"balance","src":"$17","alt":"Two rounded stone forms balanced in a blue studio","caption":"Weight & balance"}]}
      defaultIndex={0}
      accentColor="#d5a76c"
      aspectRatio="4 / 3"
      label="Sculpture studies"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | Array<{ id?, src, alt?, label?, caption? }> | no | [] | Images, accessible descriptions and optional captions. |
| activeIndex | number | no | undefined | Controlled selected image index. |
| defaultIndex | number | no | 0 | Initial index in uncontrolled mode. |
| onIndexChange | function | no | undefined | Receives the selected index. |
| accentColor | string | no | "#d5a76c" | Thumbnail selection and focus colour. |
| aspectRatio | string | no | "4 / 3" | CSS aspect ratio of the main image. |
| label | string | no | "Image gallery" | Accessible gallery label. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
