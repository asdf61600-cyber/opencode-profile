# Slice Parallax

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/slice-parallax
- **Source paths:** react `/ui-components/primitives/slice-parallax/SliceParallax.js` · css `/ui-components/primitives/slice-parallax/SliceParallax.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> An image separates into polished vertical slivers that shift with the pointer.

An image separates into polished vertical slivers that shift with the pointer. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "src": "$14",
  "alt": "Folded blue sculpture on warm stone",
  "slices": 7,
  "depth": 24,
  "gap": 4,
  "aspectRatio": "4 / 5",
  "radius": 6
}
```

## Usage example

```jsx
import SliceParallax from "./SliceParallax";

export default function Example() {
  return (
    <SliceParallax
      src="$14"
      alt="Folded blue sculpture on warm stone"
      slices={7}
      depth={24}
      gap={4}
      aspectRatio="4 / 5"
      radius={6}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| src | string | no | "" | Image URL or self-contained data URL. |
| alt | string | no | "" | Accessible description for the full image. |
| slices | number | no | 7 | Number of image sections, from 2 to 16. |
| depth | number | no | 18 | Vertical displacement scale in pixels. |
| gap | number | no | 4 | Space between sections in pixels. |
| aspectRatio | string | no | "4 / 5" | CSS aspect ratio of the complete image. |
| radius | number | no | 8 | Corner radius of each section in pixels. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
