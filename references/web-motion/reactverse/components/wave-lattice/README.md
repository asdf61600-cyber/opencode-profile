# Wave Lattice

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/wave-lattice
- **Source paths:** react `/ui-components/primitives/wave-lattice/WaveLattice.js` · css `/ui-components/primitives/wave-lattice/WaveLattice.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A fine perspective mesh drifts over a sculpted wave surface.

A fine perspective mesh drifts over a sculpted wave surface. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "color": "#a7bfd2",
  "background": "#141d26",
  "density": 22,
  "amplitude": 35,
  "speed": 12,
  "paused": false,
  "height": 420
}
```

## Usage example

```jsx
import WaveLattice from "./WaveLattice";

export default function Example() {
  return (
    <WaveLattice
      color="#a7bfd2"
      background="#141d26"
      density={22}
      amplitude={35}
      speed={12}
      paused={false}
      height={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#a7bfd2" | Mesh and foreground colour. |
| background | string | no | "#141d26" | Surface background. |
| density | number | no | 22 | Lines along each mesh axis, from 6 to 40. |
| amplitude | number | no | 35 | Wave height in SVG units, from 0 to 80. |
| speed | number | no | 12 | Duration of each drift direction in seconds. |
| children | ReactNode | no | undefined | Optional foreground content. |
| height | number \| string | no | 420 | Reserved height of the effect. |
| paused | boolean | no | false | Pause the decorative animation. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
