# Origami Reveal

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/origami-reveal
- **Source paths:** react `/ui-components/primitives/origami-reveal/OrigamiReveal.js` · css `/ui-components/primitives/origami-reveal/OrigamiReveal.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Four triangular paper folds lift in 3D to uncover an image.

Four triangular paper folds lift in 3D to uncover an image. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "src": "$14",
  "alt": "Folded blue sculpture on warm stone",
  "cover": "UNFOLD\nSOMETHING",
  "color": "#c5b3cc",
  "inkColor": "#3a2d40",
  "duration": 1100,
  "aspectRatio": "4 / 3",
  "defaultOpen": false,
  "label": "Fold or unfold the image cover",
  "style": {
    "fontSize": 36,
    "fontWeight": 600,
    "letterSpacing": "-.05em",
    "whiteSpace": "pre-line"
  }
}
```

## Usage example

```jsx
import OrigamiReveal from "./OrigamiReveal";

export default function Example() {
  return (
    <OrigamiReveal
      src="$14"
      alt="Folded blue sculpture on warm stone"
      cover="UNFOLD\nSOMETHING"
      color="#c5b3cc"
      inkColor="#3a2d40"
      duration={1100}
      aspectRatio="4 / 3"
      defaultOpen={false}
      label="Fold or unfold the image cover"
      style={{"fontSize":36,"fontWeight":600,"letterSpacing":"-.05em","whiteSpace":"pre-line"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| src | string | no | "" | Image URL revealed beneath the folded paper. |
| alt | string | no | "" | Accessible description of the revealed image. |
| cover | ReactNode | no | undefined | Text or non-interactive React content on the folded cover. |
| open | boolean | no | undefined | Optional controlled unfolded state. |
| defaultOpen | boolean | no | false | Initial unfolded state when uncontrolled. |
| onOpenChange | function | no | undefined | Called with the requested unfolded state. |
| color | string | no | "#d4bfdc" | Paper colour; the four faces derive subtle shading from it. |
| inkColor | string | no | "#33283e" | Cover content colour. |
| duration | number | no | 900 | 3D folding transition duration in milliseconds. |
| aspectRatio | string | no | "4 / 3" | CSS aspect ratio for the bounded viewport. |
| label | string | no | "Toggle folded cover" | Accessible label for the folding toggle. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
