# Solar Veil

- **Category:** Backgrounds
- **Tags:** Backgrounds, WebGL, Shader Scenes, Interactive
- **Page:** https://reactverse.dev/components/solar-veil
- **Source paths:** react `/ui-components/patterns/solar-veil/SolarVeil.js` · css `/ui-components/patterns/solar-veil/SolarVeil.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Copper light curtains hang in fine, flowing folds above a dark horizon.

Translucent sheets of amber and copper drift across a near-black field. Each veil has a glowing lower hem and fine vertical filaments that catch the light as the folds turn. The warm, theatrical composition leaves the lower edge quiet for foreground content.

## Demo props

```json
{
  "speed": 0.65,
  "folds": 9,
  "intensity": 1,
  "scale": 1,
  "grain": 0.04,
  "mouseInfluence": 1,
  "overlayOpacity": 0.3,
  "paused": false,
  "minHeight": 480
}
```

## Usage example

```jsx
import SolarVeil from "./SolarVeil";

export default function Example() {
  return (
    <SolarVeil
      speed={0.65}
      folds={9}
      intensity={1}
      scale={1}
      grain={0.04}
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
| folds | number | no | 9 | Fold frequency from 4 to 18. Higher values create narrower, more closely spaced curtain pleats. |
| speed | number | no | 0.65 | Motion speed from 0 to 4. Zero freezes time while retaining pointer interaction. |
| intensity | number | no | 1 | Light intensity from 0.4 to 2. Adjusts the shader brightness without changing the foreground content. |
| scale | number | no | 1 | Scene magnification from 0.6 to 1.6. Higher values bring the forms closer. |
| grain | number | no | 0.04 | Film grain strength from 0 to 0.2. Zero removes the texture. |
| mouseInfluence | number | no | 1 | Mouse parallax strength from 0 to 3. Zero disables it. Touch input is ignored. |
| overlayOpacity | number | no | 0.3 | Opacity of the dark overlay, from 0 to 1. Use it to soften the scene behind foreground text. |
| paused | boolean | no | false | Freeze time and pointer animation at the current frame. Prop edits still update the scene; resuming preserves elapsed time. |
| minHeight | number \| string | no | 420 | Minimum container height in pixels or a CSS length. Use style for additional sizing. |
| children | ReactNode | no | undefined | Optional foreground content above the decorative canvas. Supply your own layout and text colours. |
| className | string | no | "" | Additional CSS classes merged with the base component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined dimensions and visual overrides. |
