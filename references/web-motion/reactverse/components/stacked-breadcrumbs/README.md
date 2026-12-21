# Stacked Breadcrumbs

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/stacked-breadcrumbs
- **Source paths:** react `/ui-components/primitives/stacked-breadcrumbs/StackedBreadcrumbs.js` · css `/ui-components/primitives/stacked-breadcrumbs/StackedBreadcrumbs.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Layered chevron tabs create a compact trail with a distinct current page.

Layered chevron tabs create a compact trail with a distinct current page. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "items": [
    {
      "id": "home",
      "label": "Home",
      "href": "/"
    },
    {
      "id": "collection",
      "label": "Collection",
      "href": "/components"
    },
    {
      "id": "cards",
      "label": "Cards",
      "href": "/categories/cards"
    }
  ],
  "label": "Breadcrumb",
  "color": "#cbb399",
  "background": "#2d2721"
}
```

## Usage example

```jsx
import StackedBreadcrumbs from "./StackedBreadcrumbs";

export default function Example() {
  return (
    <StackedBreadcrumbs
      items={[{"id":"home","label":"Home","href":"/"},{"id":"collection","label":"Collection","href":"/components"},{"id":"cards","label":"Cards","href":"/categories/cards"}]}
      label="Breadcrumb"
      color="#cbb399"
      background="#2d2721"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | Array<{ id?, label, href? }> | no | [] | Ordered path items; provide href for every item except the last. |
| label | string | no | "Breadcrumb" | Accessible navigation label. |
| color | string | no | "#cbb399" | Current-page background colour. |
| background | string | no | "#2d2721" | Ancestor-link background colour. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
