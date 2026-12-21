# Hanging Card

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/hanging-card
- **Source paths:** react `/ui-components/primitives/hanging-card/HangingCard.js` · css `/ui-components/primitives/hanging-card/HangingCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A suspended badge swings naturally after you drag and release its handle.

A suspended badge swings naturally after you drag and release its handle. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "eyebrow": "VISITOR / STUDIO 010",
  "children": "Good things\ntake shape.",
  "footer": "DESIGN DEPARTMENT",
  "color": "#c5b29d",
  "background": "#e4dacb",
  "strapColor": "#777b92",
  "height": 420,
  "width": 240,
  "label": "Move card",
  "disabled": false
}
```

## Usage example

```jsx
import HangingCard from "./HangingCard";

export default function Example() {
  return (
    <HangingCard
      eyebrow="VISITOR / STUDIO 010"
      children="Good things\ntake shape."
      footer="DESIGN DEPARTMENT"
      color="#c5b29d"
      background="#e4dacb"
      strapColor="#777b92"
      height={420}
      width={240}
      label="Move card"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Main badge content. |
| eyebrow | ReactNode | no | undefined | Optional small heading. |
| footer | ReactNode | no | undefined | Optional footer content. |
| color | string | no | "#c5b29d" | Footer divider colour. |
| background | string | no | "#e4dacb" | Badge surface colour. |
| strapColor | string | no | "#777b92" | Woven strap colour. |
| height | number \| string | no | 420 | Reserved height around the swinging card. |
| width | number | no | 240 | Badge width in pixels, limited to 70% of the available width. |
| label | string | no | "Move card" | Accessible drag-handle label. |
| disabled | boolean | no | false | Disable the drag handle. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
