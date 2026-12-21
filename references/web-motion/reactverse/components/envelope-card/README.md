# Envelope Card

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/envelope-card
- **Source paths:** react `/ui-components/primitives/envelope-card/EnvelopeCard.js` · css `/ui-components/primitives/envelope-card/EnvelopeCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A paper flap lifts in 3D as a message slides out of its envelope.

A paper flap lifts in 3D as a message slides out of its envelope. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "children": "A note for you.\n\nMake something\nworth keeping.",
  "defaultOpen": true,
  "label": "Open envelope",
  "closeLabel": "Close envelope",
  "color": "#b8a38d",
  "paperColor": "#eee5d7",
  "inkColor": "#43372d",
  "sealColor": "#8d5b50"
}
```

## Usage example

```jsx
import EnvelopeCard from "./EnvelopeCard";

export default function Example() {
  return (
    <EnvelopeCard
      children="A note for you.\n\nMake something\nworth keeping."
      defaultOpen={true}
      label="Open envelope"
      closeLabel="Close envelope"
      color="#b8a38d"
      paperColor="#eee5d7"
      inkColor="#43372d"
      sealColor="#8d5b50"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Your message or letter content. |
| open | boolean | no | undefined | Controlled open state. |
| defaultOpen | boolean | no | false | Initial uncontrolled open state. |
| onOpenChange | function | no | undefined | Receives the requested open state. |
| label | string | no | "Open envelope" | Closed-state button label. |
| closeLabel | string | no | "Close envelope" | Open-state button label. |
| color | string | no | "#b8a38d" | Envelope paper colour. |
| paperColor | string | no | "#eee5d7" | Letter surface colour. |
| inkColor | string | no | "#43372d" | Letter text and focus colour. |
| sealColor | string | no | "#8d5b50" | Seal colour. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
