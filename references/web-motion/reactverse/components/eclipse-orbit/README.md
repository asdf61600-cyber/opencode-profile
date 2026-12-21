# Eclipse Orbit

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/eclipse-orbit
- **Source paths:** react `/ui-components/primitives/eclipse-orbit/EclipseOrbit.js` · css `/ui-components/primitives/eclipse-orbit/EclipseOrbit.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A shadowed sphere wrapped in fine orbital rings and warm rim light.

A shadowed sphere wrapped in fine orbital rings and warm rim light. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "color": "#f2bc8f",
  "background": "#100f14",
  "size": 230,
  "speed": 20,
  "tilt": -28,
  "minHeight": 420
}
```

## Usage example

```jsx
import EclipseOrbit from "./EclipseOrbit";

export default function Example() {
  return (
    <EclipseOrbit
      color="#f2bc8f"
      background="#100f14"
      size={230}
      speed={20}
      tilt={-28}
      minHeight={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#f4c698" | Rim, ring, and orbiting particle colour. |
| background | string | no | "#100f14" | Background CSS colour. |
| size | number | no | 210 | Preferred sphere diameter in pixels, capped to 55% of the container. |
| speed | number | no | 20 | Orbit duration in seconds. |
| tilt | number | no | -28 | Scene rotation in degrees. |
| minHeight | number \| string | no | 380 | Minimum height in pixels or a CSS length. |
| children | ReactNode | no | undefined | Optional content above the orbital scene. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
