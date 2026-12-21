# Glacial Rift

- **Category:** Backgrounds
- **Tags:** Backgrounds, WebGL, Shader Scenes, Interactive
- **Page:** https://reactverse.dev/components/glacial-rift
- **Source paths:** react `/ui-components/patterns/glacial-rift/GlacialRift.js` · css `/ui-components/patterns/glacial-rift/GlacialRift.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Sculpted ice walls frame a luminous, slowly shifting blue crevasse.

Seven layers of glacial stone open around a winding seam of pale blue light. Fine horizontal strata and frosted edges give each wall depth, while a slow current of mist moves through the centre. Pointer parallax shifts the canyon without moving the foreground.

## Demo props

```json
{
  "speed": 0.65,
  "spread": 0.5,
  "intensity": 1,
  "scale": 1,
  "grain": 0.045,
  "mouseInfluence": 1,
  "overlayOpacity": 0.3,
  "paused": false,
  "minHeight": 480
}
```

## Usage example

```jsx
import GlacialRift from "./GlacialRift";

export default function Example() {
  return (
    <GlacialRift
      speed={0.65}
      spread={0.5}
      intensity={1}
      scale={1}
      grain={0.045}
      mouseInfluence={1}
      overlayOpacity={0.3}
      paused={false}
      minHeight={480}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| spread | number | no | 0.5 | Width of the central crevasse from 0 to 1. Higher values separate the ice walls. |
| speed | number | no | 0.65 | Motion speed from 0 to 4. Zero freezes time while retaining pointer interaction. |
| intensity | number | no | 1 | Light intensity from 0.4 to 2. Adjusts the shader brightness without changing the foreground content. |
| scale | number | no | 1 | Scene magnification from 0.6 to 1.6. Higher values bring the forms closer. |
| grain | number | no | 0.045 | Film grain strength from 0 to 0.2. Zero removes the texture. |
| mouseInfluence | number | no | 1 | Mouse parallax strength from 0 to 3. Zero disables it. Touch input is ignored. |
| overlayOpacity | number | no | 0.3 | Opacity of the dark overlay, from 0 to 1. Use it to soften the scene behind foreground text. |
| paused | boolean | no | false | Freeze time and pointer animation at the current frame. Prop edits still update the scene; resuming preserves elapsed time. |
| minHeight | number \| string | no | 420 | Minimum container height in pixels or a CSS length. Use style for additional sizing. |
| children | ReactNode | no | undefined | Optional foreground content above the decorative canvas. Supply your own layout and text colours. |
| className | string | no | "" | Additional CSS classes merged with the base component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined dimensions and visual overrides. |
