# Liquify Lens

- **Category:** Backgrounds
- **Tags:** Backgrounds, Glass, Interactive, WebGL
- **Page:** https://reactverse.dev/components/liquify-lens
- **Source paths:** react `/ui-components/patterns/liquify-lens/LiquifyLens.js` · css `/ui-components/patterns/liquify-lens/LiquifyLens.module.css`
- **Dependencies:** @react-three/fiber, three
- **Added:** 2025-02-19 · **Updated:** 2026-09-09

> A movable glass lens that refracts your image.

An interactive lens that refracts a caller-supplied image. Pass backgroundImageUrl to use your own image, or leave it empty for the procedural fallback. The lens follows the pointer inside its container.

## Demo props

```json
{
  "backgroundImageUrl": "/images/nebula_rift.webp",
  "lensSize": 280,
  "strength": 0.75,
  "minHeight": 520
}
```

## Usage example

```jsx
import LiquifyLens from "./LiquifyLens";

export default function Example() {
  return (
    <LiquifyLens
      backgroundImageUrl="/images/nebula_rift.webp"
      lensSize={280}
      strength={0.75}
      minHeight={520}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| backgroundImageUrl | string | no | "" | Background image URL for the base layer. |
| lensSize | number | no | 280 | Diameter of the lens in pixels. |
| strength | number | no | 0.75 | Strength of the distortion effect (0 to 1). |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
| minHeight | number \| string | no | 520 | Minimum height for the component container. Accepts a number (pixels) or any valid CSS height string. |
| mouseRef | React.MutableRefObject<{ x: number; y: number }> | no | undefined | Optional pointer ref for external cursor tracking, values in the range [-1, 1]. |
