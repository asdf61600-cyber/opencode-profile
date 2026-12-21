# Magnetic Grid

- **Category:** Backgrounds
- **Tags:** Backgrounds, Grid, WebGL, Interactive
- **Page:** https://reactverse.dev/components/magnetic-grid
- **Source paths:** react `/ui-components/patterns/magnetic-grid/MagneticGrid.js` · css `/ui-components/patterns/magnetic-grid/MagneticGrid.module.css`
- **Dependencies:** @react-three/fiber, three
- **Added:** 2025-02-19 · **Updated:** 2026-09-09

> A grid that bends and lights up around the pointer.

Magnetic Grid renders a crisp WebGL lattice that warps around the pointer like a magnetic field. The glow stays controlled, the nodes shimmer gently, and the grid keeps a premium, technical feel without overpowering content. Use it for hero backgrounds, product launches, or data-driven storytelling.

## Demo props

```json
{
  "gridScale": 1,
  "distortion": 0.75,
  "glow": 0.65,
  "nodes": true,
  "vignette": true,
  "colorA": "#7CF7FF",
  "colorB": "#FF6BDE",
  "bg": "#080A10",
  "minHeight": 420
}
```

## Usage example

```jsx
import MagneticGrid from "./MagneticGrid";

export default function Example() {
  return (
    <MagneticGrid
      gridScale={1}
      distortion={0.75}
      glow={0.65}
      nodes={true}
      vignette={true}
      colorA="#7CF7FF"
      colorB="#FF6BDE"
      bg="#080A10"
      minHeight={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
| minHeight | number \| string | no | 420 | Minimum height for the component container. Accepts a number (pixels) or any valid CSS height string. |
| gridScale | number | no | 1 | Overall grid density and scale multiplier. |
| distortion | number | no | 0.75 | Strength of the magnetic field distortion (0 to 1). |
| glow | number | no | 0.65 | Glow intensity applied to grid lines and nodes (0 to 1). |
| nodes | boolean | no | true | Whether to show glowing grid intersections. |
| vignette | boolean | no | true | Whether to apply a soft vignette on the edges. |
| colorA | string | no | "#7CF7FF" | Primary grid color. |
| colorB | string | no | "#FF6BDE" | Secondary grid color for the gradient blend. |
| bg | string | no | "#080A10" | Background color behind the grid. |
| mouseRef | React.MutableRefObject<{ x: number; y: number }> | no | undefined | Optional pointer ref for external cursor tracking, values in the range [-1, 1]. |
| onClick | (event: React.MouseEvent) => void | no | undefined | Optional click handler for the root element. |
