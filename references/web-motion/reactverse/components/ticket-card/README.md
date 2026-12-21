# Ticket Card

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/ticket-card
- **Source paths:** react `/ui-components/primitives/ticket-card/TicketCard.js` · css `/ui-components/primitives/ticket-card/TicketCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Textured paper, die-cut notches, and a perforated stub with a subtle pointer tilt.

Textured paper, die-cut notches, and a perforated stub with a subtle pointer tilt. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "children": "THE LISTENING\nROOM",
  "stub": "ADMIT\nONE",
  "color": "#e9dac4",
  "stubColor": "#d0b693",
  "inkColor": "#35281e",
  "notchSize": 14,
  "interactive": true,
  "style": {
    "fontSize": 32,
    "fontWeight": 600,
    "letterSpacing": "-.05em",
    "whiteSpace": "pre-line",
    "lineHeight": 1.2,
    "minHeight": 220
  }
}
```

## Usage example

```jsx
import TicketCard from "./TicketCard";

export default function Example() {
  return (
    <TicketCard
      children="THE LISTENING\nROOM"
      stub="ADMIT\nONE"
      color="#e9dac4"
      stubColor="#d0b693"
      inkColor="#35281e"
      notchSize={14}
      interactive={true}
      style={{"fontSize":32,"fontWeight":600,"letterSpacing":"-.05em","whiteSpace":"pre-line","lineHeight":1.2,"minHeight":220}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Main ticket content; accepts any React node. |
| stub | ReactNode | no | undefined | Content of the detachable-looking stub; accepts any React node. |
| color | string | no | "#e9dac4" | Main paper colour. |
| stubColor | string | no | "#d4b995" | Stub paper colour. |
| inkColor | string | no | "#30251f" | Inherited text colour. |
| notchSize | number | no | 14 | Radius of the physical cutouts in pixels. |
| interactive | boolean | no | true | Enable a small pointer-driven perspective tilt. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
