# Bookmark Tabs

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/bookmark-tabs
- **Source paths:** react `/ui-components/primitives/bookmark-tabs/BookmarkTabs.js` · css `/ui-components/primitives/bookmark-tabs/BookmarkTabs.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Numbered paper tabs with a bookmark ribbon and an inset content panel.

Numbered paper tabs with a bookmark ribbon and an inset content panel. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "items": [
    {
      "value": "form",
      "label": "Form",
      "content": "Quiet shapes.\nConsidered from every angle."
    },
    {
      "value": "material",
      "label": "Material",
      "content": "Warm paper, brushed metal\nand a little imperfection."
    },
    {
      "value": "detail",
      "label": "Detail",
      "content": "Small decisions.\nLasting impressions."
    }
  ],
  "defaultValue": "form",
  "label": "Design notes",
  "color": "#caa682",
  "background": "#292421"
}
```

## Usage example

```jsx
import BookmarkTabs from "./BookmarkTabs";

export default function Example() {
  return (
    <BookmarkTabs
      items={[{"value":"form","label":"Form","content":"Quiet shapes.\nConsidered from every angle."},{"value":"material","label":"Material","content":"Warm paper, brushed metal\nand a little imperfection."},{"value":"detail","label":"Detail","content":"Small decisions.\nLasting impressions."}]}
      defaultValue="form"
      label="Design notes"
      color="#caa682"
      background="#292421"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | Array<{ value, label, content }> | no | [] | Tabs with unique values, labels and panel content. |
| value | string | no | undefined | Controlled selected tab value. |
| defaultValue | string | no | undefined | Initial selected value, falling back to the first tab. |
| onValueChange | function | no | undefined | Receives the selected item value. |
| label | string | no | "Sections" | Accessible name for the tab list. |
| color | string | no | "#caa682" | Selected tab and panel edge colour. |
| background | string | no | "#292421" | Inactive tab and content panel colour. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
