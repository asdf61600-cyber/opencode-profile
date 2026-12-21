# Spring Accordion

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/spring-accordion
- **Source paths:** react `/ui-components/primitives/spring-accordion/SpringAccordion.js` · css `/ui-components/primitives/spring-accordion/SpringAccordion.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Numbered panels open with a soft expansion and a rotating circular control.

Numbered panels open with a soft expansion and a rotating circular control. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "items": [
    {
      "id": "idea",
      "title": "Start with a feeling.",
      "content": "Collect a colour, a texture, a fragment of type. Give the idea somewhere to begin."
    },
    {
      "id": "shape",
      "title": "Find its shape.",
      "content": "Make a few studies. Keep the parts that feel right and leave room for something unexpected."
    },
    {
      "id": "move",
      "title": "Let it move.",
      "content": "A little motion gives an interface rhythm. Make every transition earn its place."
    }
  ],
  "defaultValue": "idea",
  "accentColor": "#c6b1db",
  "background": "#1a161e",
  "numbered": true
}
```

## Usage example

```jsx
import SpringAccordion from "./SpringAccordion";

export default function Example() {
  return (
    <SpringAccordion
      items={[{"id":"idea","title":"Start with a feeling.","content":"Collect a colour, a texture, a fragment of type. Give the idea somewhere to begin."},{"id":"shape","title":"Find its shape.","content":"Make a few studies. Keep the parts that feel right and leave room for something unexpected."},{"id":"move","title":"Let it move.","content":"A little motion gives an interface rhythm. Make every transition earn its place."}]}
      defaultValue="idea"
      accentColor="#c6b1db"
      background="#1a161e"
      numbered={true}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, title, content, disabled? }. Titles and content accept React nodes; use unique stable ids. |
| value | string \| number \| null | no | undefined | Controlled open item id; null closes all panels. |
| defaultValue | string \| number \| null | no | null | Initially open item id when uncontrolled. |
| onValueChange | function | no | undefined | Called with the requested item id, or null when closing. |
| accentColor | string | no | "#d2b4e3" | Number, border, and control colour. |
| background | string | no | "#1a161e" | Closed panel background. |
| numbered | boolean | no | true | Display sequential two-digit item numbers. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
