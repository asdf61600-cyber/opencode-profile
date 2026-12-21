# Marker Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/marker-text
- **Source paths:** react `/ui-components/primitives/marker-text/MarkerText.js` · css `/ui-components/primitives/marker-text/MarkerText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A loose hand-drawn mark circles or underlines your words.

A loose hand-drawn mark circles or underlines your words. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "children": "Worth a closer look.",
  "color": "#c99762",
  "variant": "circle",
  "strokeWidth": 3,
  "duration": 900,
  "defaultActive": true,
  "style": {
    "color": "#efe3d1",
    "fontSize": 40,
    "letterSpacing": "-.045em"
  }
}
```

## Usage example

```jsx
import MarkerText from "./MarkerText";

export default function Example() {
  return (
    <MarkerText
      children="Worth a closer look."
      color="#c99762"
      variant="circle"
      strokeWidth={3}
      duration={900}
      defaultActive={true}
      style={{"color":"#efe3d1","fontSize":40,"letterSpacing":"-.045em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | The content to mark. The stroke follows text size and wrapping; use text or non-interactive React content. |
| color | string | no | "#d8ad78" | Marker stroke colour. |
| variant | string | no | "circle" | circle or underline. |
| strokeWidth | number | no | 3 | Stroke width in pixels, unaffected by text scaling. |
| duration | number | no | 700 | Drawing duration in milliseconds. Interrupted hover transitions reverse smoothly from their current position. |
| active | boolean | no | undefined | Optional controlled visibility of the mark. |
| defaultActive | boolean | no | true | Keep the mark visible; false makes it appear on hover or focus. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
