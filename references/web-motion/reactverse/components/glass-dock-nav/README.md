# Glass Dock Nav

- **Category:** Navigation
- **Tags:** Navigation, Tabs, Glass, UI component
- **Page:** https://reactverse.dev/components/glass-dock-nav
- **Source paths:** react `/ui-components/patterns/glass-dock-nav/GlassDockNav.js` · css `/ui-components/patterns/glass-dock-nav/GlassDockNav.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2025-01-20 · **Updated:** 2026-09-09

> A translucent navigation dock with a sliding highlight.

Glass Dock Nav gives you a compact, glassy navigation strip that feels like a dock. Each item sits inside a pill-shaped bar with a subtle glow, while a sliding highlight and gentle 3D tilt on pointer movement keep it feeling modern and interactive.

## Demo props

```json
{
  "items": [
    {
      "id": "overview",
      "label": "Overview"
    },
    {
      "id": "analytics",
      "label": "Analytics"
    },
    {
      "id": "billing",
      "label": "Billing"
    },
    {
      "id": "settings",
      "label": "Settings"
    }
  ],
  "colors": [
    "#020617",
    "#22d3ee"
  ],
  "intensity": 0.9,
  "tilt": 1,
  "minHeight": 120
}
```

## Usage example

```jsx
import GlassDockNav from "./GlassDockNav";

export default function Example() {
  return (
    <GlassDockNav
      items={[{"id":"overview","label":"Overview"},{"id":"analytics","label":"Analytics"},{"id":"billing","label":"Billing"},{"id":"settings","label":"Settings"}]}
      colors={["#020617","#22d3ee"]}
      intensity={0.9}
      tilt={1}
      minHeight={120}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | { id: string; label: string }[] | no | [] | Array of navigation items to render inside the dock. Each item needs a unique id and a label. |
| activeId | string | no | undefined | Optional controlled active item id. When provided, the component treats this as the source of truth and calls onChange when items are clicked. |
| onChange | (id: string) => void | no | undefined | Called when the selection or field values change. |
| colors | string[] | no | ["#020617", "#22d3ee"] | Array of up to two hex colors used for the dock background and highlight accent. |
| intensity | number | no | 0.9 | Overall strength of the sliding highlight under the active item. |
| tilt | number | no | 1 | How much the dock tilts in 3D as you move the pointer across the component. |
| minHeight | number \| string | no | 120 | Minimum height for the dock container. Accepts a number (pixels) or any valid CSS height string. |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
