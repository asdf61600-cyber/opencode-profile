# Iris Reveal

- **Category:** Images
- **Tags:** Images, React, Animation
- **Page:** https://reactverse.dev/components/iris-reveal
- **Source paths:** react `/ui-components/primitives/iris-reveal/IrisReveal.js` · css `/ui-components/primitives/iris-reveal/IrisReveal.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A circular aperture opens through a quiet cover to reveal your image.

A circular aperture opens through a quiet cover to reveal your image. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "src": "$14",
  "alt": "Two rounded stone forms balanced in a blue studio",
  "cover": "A NEW\nPERSPECTIVE",
  "color": "#202b35",
  "inkColor": "#d9e4eb",
  "duration": 1000,
  "aspectRatio": "4 / 3",
  "defaultOpen": false,
  "label": "Open or close image aperture",
  "style": {
    "fontSize": 34,
    "letterSpacing": "-.05em",
    "lineHeight": 1.15,
    "whiteSpace": "pre-line"
  }
}
```

## Usage example

```jsx
import IrisReveal from "./IrisReveal";

export default function Example() {
  return (
    <IrisReveal
      src="$14"
      alt="Two rounded stone forms balanced in a blue studio"
      cover="A NEW\nPERSPECTIVE"
      color="#202b35"
      inkColor="#d9e4eb"
      duration={1000}
      aspectRatio="4 / 3"
      defaultOpen={false}
      label="Open or close image aperture"
      style={{"fontSize":34,"letterSpacing":"-.05em","lineHeight":1.15,"whiteSpace":"pre-line"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| src | string | no | "" | Image URL beneath the cover. |
| alt | string | no | "" | Accessible description of the image. |
| cover | ReactNode | no | undefined | Text or non-interactive React content on the cover. |
| open | boolean | no | undefined | Optional controlled open state. |
| defaultOpen | boolean | no | false | Initial open state when uncontrolled. |
| onOpenChange | function | no | undefined | Called with the requested open state. |
| color | string | no | "#1c2430" | Cover background. |
| inkColor | string | no | "#d6e0e7" | Cover text and ring colour. |
| duration | number | no | 900 | Aperture transition duration in milliseconds. |
| aspectRatio | string | no | "4 / 3" | CSS aspect ratio for the viewport. |
| label | string | no | "Toggle image reveal" | Accessible toggle label. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
