# Image Loupe

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/image-loupe
- **Source paths:** react `/ui-components/primitives/image-loupe/ImageLoupe.js` · css `/ui-components/primitives/image-loupe/ImageLoupe.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A glass-rimmed loupe follows the pointer to reveal the finer details.

A glass-rimmed loupe follows the pointer to reveal the finer details. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "src": "$14",
  "alt": "A ribbed ceramic form in soft amber light",
  "zoom": 2.5,
  "lensSize": 145,
  "aspectRatio": "4 / 3",
  "borderColor": "#e5d1b8",
  "alwaysVisible": true,
  "label": "Magnifier. Use arrow keys to move."
}
```

## Usage example

```jsx
import ImageLoupe from "./ImageLoupe";

export default function Example() {
  return (
    <ImageLoupe
      src="$14"
      alt="A ribbed ceramic form in soft amber light"
      zoom={2.5}
      lensSize={145}
      aspectRatio="4 / 3"
      borderColor="#e5d1b8"
      alwaysVisible={true}
      label="Magnifier. Use arrow keys to move."
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| src | string | no | "" | Image URL. Use sufficiently high resolution for the selected magnification. |
| alt | string | no | "" | Accessible description of the base image. |
| zoom | number | no | 2 | Magnification factor, clamped to at least one. |
| lensSize | number | no | 140 | Preferred lens diameter in pixels, capped to 80% of the image width. |
| aspectRatio | string | no | "4 / 3" | CSS aspect ratio for the image viewport. |
| borderColor | string | no | "#e9ddd0" | Lens rim and focus ring colour. |
| defaultPosition | { x: number; y: number } | no | {x:50,y:50} | Initial { x, y } lens centre as percentages between 0 and 100. |
| alwaysVisible | boolean | no | false | Show the lens even without pointer hover or keyboard focus. |
| label | string | no | "Move magnifier" | Accessible label for the magnifier control. Arrow keys move by five percentage points; touch users can tap to reposition. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
