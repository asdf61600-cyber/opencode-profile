# Luminous Ridges

- **Category:** Backgrounds
- **Tags:** Backgrounds, WebGL, Interactive, Animation
- **Page:** https://reactverse.dev/components/luminous-ridges
- **Source paths:** react `/ui-components/patterns/luminous-ridges/LuminousRidges.js` · css `/ui-components/patterns/luminous-ridges/LuminousRidges.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Glowing landscape ridges beneath drifting digital mist.

Luminous Ridges brings the procedural hero landscape from Callum Eddisford's portfolio into a standalone React background. Four layers of rose and violet terrain move beneath a pale sky, with dot-matrix characters, film grain and gentle pointer parallax. The original GLSL runs on a single WebGL 2 triangle, with a static CSS landscape when WebGL is unavailable.

## Demo props

```json
{
  "speed": 1,
  "grain": 0.06,
  "mouseInfluence": 1,
  "scrollProgress": 0,
  "overlayOpacity": 1,
  "paused": false,
  "minHeight": 480
}
```

## Usage example

```jsx
import LuminousRidges from "./LuminousRidges";

export default function Example() {
  return (
    <LuminousRidges
      speed={1}
      grain={0.06}
      mouseInfluence={1}
      scrollProgress={0}
      overlayOpacity={1}
      paused={false}
      minHeight={480}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| speed | number | no | 1 | Drift speed from 0 to 4. One matches the portfolio; zero freezes time while retaining pointer interaction. |
| grain | number | no | 0.06 | Film grain strength from 0 to 0.2. Zero removes the grain. |
| mouseInfluence | number | no | 1 | Mouse parallax multiplier from 0 to 3. Zero disables pointer movement. Touch input is ignored. |
| scrollProgress | number | no | 0 | Controlled terrain displacement from 0 to 1. Connect it to your own scroll progress; the component does not listen to page scrolling. Ignored under reduced motion. |
| overlayOpacity | number | no | 1 | Opacity of the original dark overlay, from 0 to 1. Lower values expose the brighter shader colours. |
| paused | boolean | no | false | Freeze time and pointer animation at the current frame. Prop changes still update the scene. Resuming preserves the elapsed animation time. |
| minHeight | number \| string | no | 420 | Minimum container height in pixels or a CSS length. Use style for additional sizing. |
| children | ReactNode | no | undefined | Optional foreground content above the decorative canvas and overlay. Supply your own layout and text colours. |
| className | string | no | "" | Additional CSS classes merged with the component's base styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined dimensions and visual overrides. |
