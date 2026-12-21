# Caustic Surface

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/caustic-surface
- **Source paths:** react `/ui-components/primitives/caustic-surface/CausticSurface.js` · css `/ui-components/primitives/caustic-surface/CausticSurface.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Distorted pools of light drift across a deep water surface.

Distorted pools of light drift across a deep water surface. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "color": "#8acde2",
  "background": "#102b40",
  "speed": 18,
  "intensity": 0.6,
  "scale": 90,
  "paused": false,
  "height": 420
}
```

## Usage example

```jsx
import CausticSurface from "./CausticSurface";

export default function Example() {
  return (
    <CausticSurface
      color="#8acde2"
      background="#102b40"
      speed={18}
      intensity={0.6}
      scale={90}
      paused={false}
      height={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#8acde2" | Colour of the moving light. |
| background | string | no | "#102b40" | Base surface colour. |
| speed | number | no | 18 | Drift cycle duration in seconds. |
| intensity | number | no | 0.6 | Light opacity from zero to one. |
| scale | number | no | 90 | Approximate cell size in pixels. |
| children | ReactNode | no | undefined | Optional foreground content. |
| height | number \| string | no | 420 | Reserved height of the effect. |
| paused | boolean | no | false | Pause the decorative animation. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
