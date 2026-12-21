# Orbit Loader

- **Category:** Feedback
- **Tags:** Feedback, React, Animation
- **Page:** https://reactverse.dev/components/orbit-loader
- **Source paths:** react `/ui-components/primitives/orbit-loader/OrbitLoader.js` · css `/ui-components/primitives/orbit-loader/OrbitLoader.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Three tilted rings turn around a pin of light while content loads.

Three tilted rings turn around a pin of light while content loads. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "size": 110,
  "color": "#cebae2",
  "speed": 2,
  "label": "Preparing your canvas",
  "loading": true,
  "children": "Ready to create."
}
```

## Usage example

```jsx
import OrbitLoader from "./OrbitLoader";

export default function Example() {
  return (
    <OrbitLoader
      size={110}
      color="#cebae2"
      speed={2}
      label="Preparing your canvas"
      loading={true}
      children="Ready to create."
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| size | number | no | 90 | Outer diameter in pixels. |
| color | string | no | "#d7c0e7" | Ring and centre colour. |
| speed | number | no | 2 | Base revolution duration in seconds. |
| label | string | no | "Loading" | Accessible loading status, also displayed beneath the rings. |
| loading | boolean | no | true | Show the loader when true; render children when false. |
| children | ReactNode | no | undefined | Content to reveal when loading completes. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
