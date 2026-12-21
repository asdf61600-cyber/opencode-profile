# Photon Grid

- **Category:** Backgrounds
- **Tags:** Backgrounds, WebGL, Grid
- **Page:** https://reactverse.dev/components/photon-grid
- **Source paths:** react `/ui-components/patterns/photon-grid/PhotonGrid.js` · css `/ui-components/patterns/photon-grid/PhotonGrid.module.css`
- **Dependencies:** three, @react-three/fiber, @react-three/drei
- **Added:** 2025-01-20 · **Updated:** 2026-09-09

> A perspective grid with an animated horizon.

Photon Grid gives you a futuristic dashboard-style canvas built from a glowing 3D grid, a soft horizon glow and a centered headline. The backdrop leans subtly towards your cursor, while the text block tilts and breathes with light to feel like a premium layout for dark product pages.

## Demo props

```json
{
  "text": "Light up your launch",
  "accentText": "Photon grid for dark product pages",
  "colors": [
    "#020617",
    "#22d3ee",
    "#f97316"
  ],
  "intensity": 0.9,
  "tilt": 1.1,
  "parallax": 1.2,
  "speed": 0.6,
  "density": 1.4,
  "minHeight": 360
}
```

## Usage example

```jsx
import PhotonGrid from "./PhotonGrid";

export default function Example() {
  return (
    <PhotonGrid
      text="Light up your launch"
      accentText="Photon grid for dark product pages"
      colors={["#020617","#22d3ee","#f97316"]}
      intensity={0.9}
      tilt={1.1}
      parallax={1.2}
      speed={0.6}
      density={1.4}
      minHeight={360}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Main headline shown in the center of the layout, rendered with a bright, layered glow on top of the photon grid. |
| accentText | string | no | "" | Optional supporting line beneath the main headline, ideal for a short product tagline or description. |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
| colors | string[] | no | ["#020617", "#22d3ee", "#e879f9"] | Array of up to three hex colors used for the canvas, grid lines and accent horizon glow. |
| intensity | number | no | 0.9 | Overall brightness and strength of the grid glow and horizon light. Lower values feel softer and more subtle. |
| tilt | number | no | 1.1 | How dramatically the headline block tilts in 3D as you move the pointer across the grid. |
| parallax | number | no | 1.2 | How much the glow and grid respond to pointer movement for a parallax feel. |
| speed | number | no | 0.6 | Speed multiplier for the flowing grid animation and horizon sweep. |
| density | number | no | 1.4 | Controls how dense and tight the grid lines appear across the canvas. |
| minHeight | number \| string | no | 320 | Minimum height for the grid section. Accepts a number (pixels) or any valid CSS height string. |
