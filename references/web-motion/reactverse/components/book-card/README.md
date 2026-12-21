# Book Card

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/book-card
- **Source paths:** react `/ui-components/primitives/book-card/BookCard.js` · css `/ui-components/primitives/book-card/BookCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A dimensional cover swings open to reveal the page inside.

A dimensional cover swings open to reveal the page inside. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "cover": "QUIET\nOBJECTS",
  "children": "Look closer.\nThere is more here.",
  "coverImage": "$14",
  "color": "#8b7370",
  "paperColor": "#eee5d6",
  "inkColor": "#42332b",
  "defaultOpen": false,
  "width": 220,
  "height": 400,
  "label": "Open or close the book",
  "style": {
    "fontSize": 29,
    "fontWeight": 500,
    "letterSpacing": "-.045em",
    "whiteSpace": "pre-line"
  }
}
```

## Usage example

```jsx
import BookCard from "./BookCard";

export default function Example() {
  return (
    <BookCard
      cover="QUIET\nOBJECTS"
      children="Look closer.\nThere is more here."
      coverImage="$14"
      color="#8b7370"
      paperColor="#eee5d6"
      inkColor="#42332b"
      defaultOpen={false}
      width={220}
      height={400}
      label="Open or close the book"
      style={{"fontSize":29,"fontWeight":500,"letterSpacing":"-.045em","whiteSpace":"pre-line"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| cover | ReactNode | no | undefined | Content printed on the cover. Text or non-interactive React content is recommended. |
| children | ReactNode | no | undefined | Content of the inside page. Hidden content is inert while the cover is closed. |
| coverImage | string | no | "" | Optional image URL for the cover. |
| color | string | no | "#9b7465" | Cover colour, visible when no image is supplied. |
| paperColor | string | no | "#eee5d6" | Page and inner cover colour. |
| inkColor | string | no | "#332a27" | Inside page text colour. |
| open | boolean | no | undefined | Optional controlled open state. |
| defaultOpen | boolean | no | false | Initial open state when uncontrolled. |
| onOpenChange | function | no | undefined | Called with the requested open state. |
| width | number | no | 220 | Preferred book width in pixels, capped to 42% of the viewport to leave room for opening. |
| height | number \| string | no | 360 | Bounded viewport height in pixels or a CSS length. |
| label | string | no | "Open or close book" | Accessible book toggle label. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
