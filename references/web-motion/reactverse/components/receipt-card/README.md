# Receipt Card

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/receipt-card
- **Source paths:** react `/ui-components/primitives/receipt-card/ReceiptCard.js` · css `/ui-components/primitives/receipt-card/ReceiptCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A lightly textured receipt pairs precise item rows with a torn paper edge.

A lightly textured receipt pairs precise item rows with a torn paper edge. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "title": "OBJECTS / STUDIO",
  "subtitle": "Small editions, considered details",
  "items": [
    {
      "id": "vase",
      "label": "Ceramic study",
      "detail": "Sand / edition 04",
      "value": "£48.00"
    },
    {
      "id": "print",
      "label": "Form print",
      "detail": "Uncoated paper / A3",
      "value": "£24.00"
    },
    {
      "id": "delivery",
      "label": "Delivery",
      "value": "£4.00"
    }
  ],
  "totalLabel": "TOTAL",
  "total": "£76.00",
  "footer": "Thank you for supporting\nindependent design.",
  "color": "#373029",
  "paperColor": "#e9dfce"
}
```

## Usage example

```jsx
import ReceiptCard from "./ReceiptCard";

export default function Example() {
  return (
    <ReceiptCard
      title="OBJECTS / STUDIO"
      subtitle="Small editions, considered details"
      items={[{"id":"vase","label":"Ceramic study","detail":"Sand / edition 04","value":"£48.00"},{"id":"print","label":"Form print","detail":"Uncoated paper / A3","value":"£24.00"},{"id":"delivery","label":"Delivery","value":"£4.00"}]}
      totalLabel="TOTAL"
      total="£76.00"
      footer="Thank you for supporting\nindependent design."
      color="#373029"
      paperColor="#e9dfce"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| title | ReactNode | no | undefined | Receipt heading. |
| subtitle | ReactNode | no | undefined | Optional text below the heading. |
| items | Array<{ id?, label, detail?, value }> | no | [] | Display rows with caller-formatted values. |
| totalLabel | ReactNode | no | undefined | Label for the final row. |
| total | ReactNode | no | undefined | Caller-formatted total; the component does not calculate amounts. |
| footer | ReactNode | no | undefined | Optional footer content. |
| color | string | no | "#373029" | Ink colour. |
| paperColor | string | no | "#e9dfce" | Receipt surface colour. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
