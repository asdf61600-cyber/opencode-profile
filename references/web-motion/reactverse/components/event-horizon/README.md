# Event Horizon

- **Category:** Backgrounds
- **Tags:** Backgrounds, WebGL, Shader Scenes, Interactive
- **Page:** https://reactverse.dev/components/event-horizon
- **Source paths:** react `/ui-components/patterns/event-horizon/EventHorizon.js` · css `/ui-components/patterns/event-horizon/EventHorizon.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A dark celestial silhouette bends warm orbital threads into a glowing disc.

An oblique accretion disc circles a dark centre, traced by fine moving threads and a narrow amber rim. Uneven illumination and a faint halo give the orbit a cinematic sense of depth. The scene is a stylised procedural illustration with no models, textures or scientific simulation.

## Demo props

```json
{
  "speed": 0.65,
  "tilt": 0.38,
  "intensity": 1,
  "scale": 1,
  "grain": 0.035,
  "mouseInfluence": 1,
  "overlayOpacity": 0.3,
  "paused": false,
  "minHeight": 480
}
```

## Usage example

```jsx
import EventHorizon from "./EventHorizon";

export default function Example() {
  return (
    <EventHorizon
      speed={0.65}
      tilt={0.38}
      intensity={1}
      scale={1}
      grain={0.035}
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
| tilt | number | no | 0.38 | Apparent opening of the elliptical disc from 0.2 to 0.75. Lower values flatten the orbit; higher values reveal more of its surface. |
| speed | number | no | 0.65 | Motion speed from 0 to 4. Zero freezes time while retaining pointer interaction. |
| intensity | number | no | 1 | Light intensity from 0.4 to 2. Adjusts the shader brightness without changing the foreground content. |
| scale | number | no | 1 | Scene magnification from 0.6 to 1.6. Higher values bring the forms closer. |
| grain | number | no | 0.035 | Film grain strength from 0 to 0.2. Zero removes the texture. |
| mouseInfluence | number | no | 1 | Mouse parallax strength from 0 to 3. Zero disables it. Touch input is ignored. |
| overlayOpacity | number | no | 0.3 | Opacity of the dark overlay, from 0 to 1. Use it to soften the scene behind foreground text. |
| paused | boolean | no | false | Freeze time and pointer animation at the current frame. Prop edits still update the scene; resuming preserves elapsed time. |
| minHeight | number \| string | no | 420 | Minimum container height in pixels or a CSS length. Use style for additional sizing. |
| children | ReactNode | no | undefined | Optional foreground content above the decorative canvas. Supply your own layout and text colours. |
| className | string | no | "" | Additional CSS classes merged with the base component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined dimensions and visual overrides. |
