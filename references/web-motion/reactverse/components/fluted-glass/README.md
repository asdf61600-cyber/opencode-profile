# Fluted Glass

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/fluted-glass
- **Source paths:** react `/ui-components/primitives/fluted-glass/FlutedGlass.js` · css `/ui-components/primitives/fluted-glass/FlutedGlass.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Vertical glass ridges refract an image and clear on hover or focus.

Vertical glass ridges refract an image and clear on hover or focus. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "src": "$14",
  "alt": "A circular pale sun above terracotta architectural steps",
  "strips": 14,
  "distortion": 1.6,
  "label": "Focus to clear the glass",
  "aspectRatio": "4 / 3",
  "duration": 650
}
```

## Usage example

```jsx
import FlutedGlass from "./FlutedGlass";

export default function Example() {
  return (
    <FlutedGlass
      src="$14"
      alt="A circular pale sun above terracotta architectural steps"
      strips={14}
      distortion={1.6}
      label="Focus to clear the glass"
      aspectRatio="4 / 3"
      duration={650}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| src | string | no | "" | Image URL to refract. |
| alt | string | no | "" | Accessible description of the image. |
| strips | number | no | 14 | Number of glass ridges, clamped between 3 and 40. |
| distortion | number | no | 1.6 | Horizontal refraction scale per ridge, clamped to at least one. |
| revealed | boolean | no | undefined | Optional controlled clear state; otherwise hover or keyboard focus clears the image. |
| label | string | no | "Focus to reveal the image" | Accessible label for the focusable reveal surface. |
| aspectRatio | string | no | "4 / 3" | CSS aspect ratio for the image viewport. |
| duration | number | no | 650 | Refraction transition duration in milliseconds. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
