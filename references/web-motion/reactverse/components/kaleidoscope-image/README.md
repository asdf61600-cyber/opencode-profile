# Kaleidoscope Image

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/kaleidoscope-image
- **Source paths:** react `/ui-components/primitives/kaleidoscope-image/KaleidoscopeImage.js` · css `/ui-components/primitives/kaleidoscope-image/KaleidoscopeImage.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Mirrored image wedges turn into a slowly rotating radial pattern.

Mirrored image wedges turn into a slowly rotating radial pattern. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "src": "$15",
  "alt": "Mirrored blue, lilac and warm gold concentric ribbons",
  "segments": 10,
  "speed": 45,
  "zoom": 0.8,
  "paused": false,
  "radius": 24
}
```

## Usage example

```jsx
import KaleidoscopeImage from "./KaleidoscopeImage";

export default function Example() {
  return (
    <KaleidoscopeImage
      src="$15"
      alt="Mirrored blue, lilac and warm gold concentric ribbons"
      segments={10}
      speed={45}
      zoom={0.8}
      paused={false}
      radius={24}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| src | string | no | "" | Source image URL or data URL. |
| alt | string | no | "" | Accessible description of the complete pattern. |
| segments | number | no | 10 | Even number of mirrored wedges, from 4 to 20. |
| speed | number | no | 45 | Seconds per complete rotation. |
| zoom | number | no | 1 | Scale of the image inside each wedge. |
| paused | boolean | no | false | Freeze the rotation. |
| radius | number | no | 24 | Frame corner radius in pixels. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
