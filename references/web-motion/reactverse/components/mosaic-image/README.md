# Mosaic Image

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/mosaic-image
- **Source paths:** react `/ui-components/primitives/mosaic-image/MosaicImage.js` · css `/ui-components/primitives/mosaic-image/MosaicImage.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> An image separates into floating ceramic-like tiles on interaction.

An image separates into floating ceramic-like tiles on interaction. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

## Demo props

```json
{
  "src": "$14",
  "alt": "Folded blue sculpture on warm stone",
  "columns": 4,
  "rows": 3,
  "gap": 4,
  "spread": 14,
  "defaultActive": false,
  "duration": 700,
  "aspectRatio": "4 / 3",
  "label": "Expand image tiles"
}
```

## Usage example

```jsx
import MosaicImage from "./MosaicImage";

export default function Example() {
  return (
    <MosaicImage
      src="$14"
      alt="Folded blue sculpture on warm stone"
      columns={4}
      rows={3}
      gap={4}
      spread={14}
      defaultActive={false}
      duration={700}
      aspectRatio="4 / 3"
      label="Expand image tiles"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| src | string | no | "" | Image URL, including portable data URLs. |
| alt | string | no | "" | Accessible image description. |
| columns | number | no | 4 | Tile columns, clamped to 1–10. |
| rows | number | no | 3 | Tile rows, clamped to 1–10. |
| gap | number | no | 4 | Gap between image tiles in pixels. |
| spread | number | no | 18 | Outward spacing per tile in pixels. Leave room around the component for expansion. |
| active | boolean | no | undefined | Optional controlled expansion state. |
| defaultActive | boolean | no | false | Initial pinned expansion state. Hover previews the expansion; click or Space toggles it. |
| onActiveChange | function | no | undefined | Called with the new pinned expansion state on activation. |
| duration | number | no | 700 | Tile transition duration in milliseconds. |
| aspectRatio | string | no | "4 / 3" | CSS aspect ratio of the complete image. |
| label | string | no | "Expand image tiles" | Accessible label for the native toggle button. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
