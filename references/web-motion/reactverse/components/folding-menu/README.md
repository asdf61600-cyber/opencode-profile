# Folding Menu

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/folding-menu
- **Source paths:** react `/ui-components/primitives/folding-menu/FoldingMenu.js` · css `/ui-components/primitives/folding-menu/FoldingMenu.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Numbered navigation panels unfold beneath a compact, tactile trigger.

Numbered navigation panels unfold beneath a compact, tactile trigger. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "trigger": "Explore the studio",
  "items": [
    {
      "id": "work",
      "label": "The collection",
      "description": "Browse every component",
      "href": "/components"
    },
    {
      "id": "backgrounds",
      "label": "Backgrounds",
      "description": "Set the atmosphere",
      "href": "/categories/backgrounds"
    },
    {
      "id": "about",
      "label": "About the library",
      "description": "How it all works",
      "href": "/about"
    }
  ],
  "defaultOpen": true,
  "label": "Studio navigation",
  "color": "#c1b1d4",
  "background": "#29242f"
}
```

## Usage example

```jsx
import FoldingMenu from "./FoldingMenu";

export default function Example() {
  return (
    <FoldingMenu
      trigger="Explore the studio"
      items={[{"id":"work","label":"The collection","description":"Browse every component","href":"/components"},{"id":"backgrounds","label":"Backgrounds","description":"Set the atmosphere","href":"/categories/backgrounds"},{"id":"about","label":"About the library","description":"How it all works","href":"/about"}]}
      defaultOpen={true}
      label="Studio navigation"
      color="#c1b1d4"
      background="#29242f"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | Array<{ id?, label, href, description? }> | no | [] | Navigation links and optional supporting descriptions. |
| trigger | ReactNode | no | undefined | Trigger button content. |
| open | boolean | no | undefined | Controlled expanded state. |
| defaultOpen | boolean | no | false | Initial uncontrolled expanded state. |
| onOpenChange | function | no | undefined | Receives the requested expanded state. |
| onSelect | function | no | undefined | Receives the clicked item and event; preventDefault can override navigation. |
| label | string | no | "Navigation" | Accessible navigation name and fallback trigger label. |
| color | string | no | "#c1b1d4" | Trigger and focus colour. |
| background | string | no | "#29242f" | Unfolded panel colour. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
