# Nebula Text Halo

- **Category:** Text Effects
- **Tags:** Text, WebGL, Hero, UI component
- **Page:** https://reactverse.dev/components/nebula-text-halo
- **Source paths:** react `/ui-components/patterns/nebula-text-halo/NebulaTextHalo.js` · css `/ui-components/patterns/nebula-text-halo/NebulaTextHalo.module.css`
- **Dependencies:** three, @react-three/fiber, @react-three/drei
- **Added:** 2025-01-15 · **Updated:** 2026-09-09

> Crisp text over a drifting, reactive colour field.

A moving colour field behind sharp, readable text. Configure the palette, text colour, font size, and pointer response through props.

## Demo props

```json
{
  "text": "Out of the ordinary.",
  "accentText": "",
  "colors": [
    "#09080f",
    "#5931b7",
    "#ca6eb0"
  ],
  "intensity": 0.55,
  "tilt": 0.35,
  "parallax": 0.65,
  "textColor": "#f3efff",
  "fontSize": "clamp(2rem, 5vw, 4.5rem)"
}
```

## Usage example

```jsx
import NebulaTextHalo from "./NebulaTextHalo";

export default function Example() {
  return (
    <NebulaTextHalo
      text="Out of the ordinary."
      accentText=""
      colors={["#09080f","#5931b7","#ca6eb0"]}
      intensity={0.55}
      tilt={0.35}
      parallax={0.65}
      textColor="#f3efff"
      fontSize="clamp(2rem, 5vw, 4.5rem)"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Main text rendered over the animated colour field. |
| accentText | string | no | "" | Optional smaller line rendered beneath the main title, useful for taglines or callouts. |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
| colors | string[] | no | ["#020617", "#22d3ee", "#e879f9"] | Array of up to three hex colors used to paint the nebula backdrop from base to accent. |
| intensity | number | no | 0.8 | Overall brightness and strength of the nebula glow. Lower values feel softer and more subtle. |
| tilt | number | no | 1 | How dramatically the headline tilts in 3D as you move the pointer. |
| parallax | number | no | 1 | How far the glow and nebula respond to pointer movement for a parallax feel. |
| minHeight | number | no | 260 | Min Height. |
| textColor | string | no | "#f3efff" | Foreground text colour. |
| fontSize | string | no | clamp(2rem, 5vw, 4.5rem) | CSS font size for the headline. |
