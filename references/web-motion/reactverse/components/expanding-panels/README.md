# Expanding Panels

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/expanding-panels
- **Source paths:** react `/ui-components/primitives/expanding-panels/ExpandingPanels.js` · css `/ui-components/primitives/expanding-panels/ExpandingPanels.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A row of panels that opens around the selected item.

A row of panels that opens around the selected item. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "items": [
    {
      "id": "dune",
      "title": "Dune",
      "description": "Contours of a quieter landscape.",
      "background": "linear-gradient(155deg, #b48c68 15%, #e0bc96 40%, #85563f 41%, #ae7d53 65%, #473026 66%)"
    },
    {
      "id": "tide",
      "title": "Tide",
      "description": "Follow a different current.",
      "background": "repeating-radial-gradient(ellipse at 20% 100%, #193b49 0%, #62898c 9%, #214957 12%, #183642 20%)"
    },
    {
      "id": "bloom",
      "title": "Bloom",
      "description": "An unexpected point of view.",
      "background": "radial-gradient(ellipse at 70% 20%, #e49aaf, transparent 50%), radial-gradient(ellipse at 0% 80%, #a94462, transparent 60%), #43233c"
    }
  ],
  "height": 380,
  "gap": 10,
  "borderRadius": 18,
  "expandRatio": 5
}
```

## Usage example

```jsx
import ExpandingPanels from "./ExpandingPanels";

export default function Example() {
  return (
    <ExpandingPanels
      items={[{"id":"dune","title":"Dune","description":"Contours of a quieter landscape.","background":"linear-gradient(155deg, #b48c68 15%, #e0bc96 40%, #85563f 41%, #ae7d53 65%, #473026 66%)"},{"id":"tide","title":"Tide","description":"Follow a different current.","background":"repeating-radial-gradient(ellipse at 20% 100%, #193b49 0%, #62898c 9%, #214957 12%, #183642 20%)"},{"id":"bloom","title":"Bloom","description":"An unexpected point of view.","background":"radial-gradient(ellipse at 70% 20%, #e49aaf, transparent 50%), radial-gradient(ellipse at 0% 80%, #a94462, transparent 60%), #43233c"}]}
      height={380}
      gap={10}
      borderRadius={18}
      expandRatio={5}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, title, description?, image?, background? }. Images are optional; backgrounds accept CSS values. Empty arrays render nothing. |
| activeIndex | number | no | undefined | Optional controlled selected index. |
| defaultActiveIndex | number | no | 0 | Initial selected index when uncontrolled. |
| onActiveChange | function | no | undefined | Called with the next index on pointer or keyboard selection. |
| onSelect | function | no | undefined | Called with (item, index) when a panel is clicked or activated with Enter/Space. |
| height | number \| string | no | 380 | Panel row height, in pixels or a CSS length. |
| gap | number | no | 10 | Space between panels in pixels. |
| borderRadius | number | no | 18 | Panel corner radius in pixels. |
| expandRatio | number | no | 5 | Flex growth of the active panel relative to its neighbours. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
| label | string | no | "Expandable panels" | Accessible group label. |
