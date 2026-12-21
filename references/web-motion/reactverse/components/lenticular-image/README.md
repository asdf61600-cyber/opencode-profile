# Lenticular Image

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/lenticular-image
- **Source paths:** react `/ui-components/primitives/lenticular-image/LenticularImage.js` · css `/ui-components/primitives/lenticular-image/LenticularImage.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Two images shift through fine optical ridges as the angle changes.

Two images shift through fine optical ridges as the angle changes. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "front": "$15",
  "back": "$16",
  "frontAlt": "Sculptural blue arches framing a pale gold sphere",
  "backAlt": "A polished silver loop against charcoal",
  "defaultValue": 20,
  "strips": 28,
  "aspectRatio": 1.25,
  "borderRadius": 14,
  "interactive": true,
  "label": "Viewing angle"
}
```

## Usage example

```jsx
import LenticularImage from "./LenticularImage";

export default function Example() {
  return (
    <LenticularImage
      front="$15"
      back="$16"
      frontAlt="Sculptural blue arches framing a pale gold sphere"
      backAlt="A polished silver loop against charcoal"
      defaultValue={20}
      strips={28}
      aspectRatio={1.25}
      borderRadius={14}
      interactive={true}
      label="Viewing angle"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| front | string | no | "" | Image source for the first viewing angle. |
| back | string | no | "" | Image source for the second viewing angle. |
| frontAlt | string | no | "" | Accessible description of the first image. |
| backAlt | string | no | "" | Accessible description of the second image. |
| value | number | no | undefined | Optional controlled viewing angle, from 0 to 100. |
| defaultValue | number | no | 0 | Initial viewing angle when uncontrolled. |
| onChange | function | no | undefined | Called with the new angle on pointer, touch, or native range keyboard input. |
| strips | number | no | 24 | Number of optical ridges, clamped from 4 to 60. |
| aspectRatio | number | no | 1.25 | Container width divided by height. |
| borderRadius | number | no | 12 | Corner radius in pixels. |
| interactive | boolean | no | true | Enable pointer and range-input control. |
| label | string | no | "Viewing angle" | Accessible label for the viewing-angle slider. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
