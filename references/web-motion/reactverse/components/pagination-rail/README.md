# Pagination Rail

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/pagination-rail
- **Source paths:** react `/ui-components/primitives/pagination-rail/PaginationRail.js` · css `/ui-components/primitives/pagination-rail/PaginationRail.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A raised selection moves through a compact row of numbered page controls.

A raised selection moves through a compact row of numbered page controls. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "defaultPage": 3,
  "count": 12,
  "visiblePages": 5,
  "color": "#c5b69f",
  "label": "Collection pages",
  "previousLabel": "Previous page",
  "nextLabel": "Next page",
  "disabled": false
}
```

## Usage example

```jsx
import PaginationRail from "./PaginationRail";

export default function Example() {
  return (
    <PaginationRail
      defaultPage={3}
      count={12}
      visiblePages={5}
      color="#c5b69f"
      label="Collection pages"
      previousLabel="Previous page"
      nextLabel="Next page"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| page | number | no | undefined | Controlled current page, using one-based numbering. |
| defaultPage | number | no | 1 | Initial uncontrolled page. |
| onPageChange | function | no | undefined | Receives the requested page number. |
| count | number | no | 1 | Total page count, with a minimum of one. |
| visiblePages | number | no | 5 | Maximum numbered buttons to show around the current page. |
| color | string | no | "#c5b69f" | Active page and focus colour. |
| label | string | no | "Pagination" | Accessible navigation label. |
| previousLabel | string | no | "Previous page" | Previous button label. |
| nextLabel | string | no | "Next page" | Next button label. |
| formatLabel | function | no | undefined | Formats each page button accessible label. |
| disabled | boolean | no | false | Disable all controls. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
