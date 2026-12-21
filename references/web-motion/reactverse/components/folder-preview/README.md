# Folder Preview

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/folder-preview
- **Source paths:** react `/ui-components/primitives/folder-preview/FolderPreview.js` · css `/ui-components/primitives/folder-preview/FolderPreview.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A dimensional folder opens to fan out its contents.

A dimensional folder opens to fan out its contents. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "items": [
    {
      "id": "arch",
      "title": "Blue hour",
      "description": "Light / Architecture",
      "image": "$14",
      "alt": "Sculptural blue arches framing a pale gold sphere"
    },
    {
      "id": "chrome",
      "title": "Liquid metal",
      "description": "Material / Reflection",
      "image": "$15",
      "alt": "A polished silver loop against charcoal"
    },
    {
      "id": "coral",
      "title": "Warm geometry",
      "description": "Form / Colour",
      "image": "$16",
      "alt": "Nested terracotta arches and a pale sun"
    }
  ],
  "label": "Collected things",
  "defaultOpen": false,
  "color": "#bca1d1",
  "paperColor": "#ece4d9",
  "width": 290,
  "height": 370
}
```

## Usage example

```jsx
import FolderPreview from "./FolderPreview";

export default function Example() {
  return (
    <FolderPreview
      items={[{"id":"arch","title":"Blue hour","description":"Light / Architecture","image":"$14","alt":"Sculptural blue arches framing a pale gold sphere"},{"id":"chrome","title":"Liquid metal","description":"Material / Reflection","image":"$15","alt":"A polished silver loop against charcoal"},{"id":"coral","title":"Warm geometry","description":"Form / Colour","image":"$16","alt":"Nested terracotta arches and a pale sun"}]}
      label="Collected things"
      defaultOpen={false}
      color="#bca1d1"
      paperColor="#ece4d9"
      width={290}
      height={370}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, title?, image?, content? }. The folder previews up to five items; content accepts any React node. |
| label | string | no | "" | Optional text printed on the folder front. |
| open | boolean | no | undefined | Optional controlled expanded state. |
| defaultOpen | boolean | no | false | Initial expanded state when uncontrolled. |
| onOpenChange | function | no | undefined | Called with the requested expanded state. |
| onSelect | function | no | undefined | Called with (item, index) when an exposed paper is activated. |
| color | string | no | "#bca1d1" | Folder material colour. |
| paperColor | string | no | "#ece4d9" | Inner paper background. |
| width | number | no | 290 | Preferred folder width in pixels, capped to 80% of its container. |
| height | number \| string | no | 350 | Height of the bounded folder viewport in pixels or a CSS length. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
