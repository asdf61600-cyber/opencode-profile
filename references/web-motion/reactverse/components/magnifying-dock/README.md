# Magnifying Dock

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/magnifying-dock
- **Source paths:** react `/ui-components/primitives/magnifying-dock/MagnifyingDock.js` · css `/ui-components/primitives/magnifying-dock/MagnifyingDock.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Dock icons grow around the pointer with lifted labels and a soft glass base.

Dock icons grow around the pointer with lifted labels and a soft glass base. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "items": [
    {
      "id": "library",
      "label": "Library",
      "icon": "▧",
      "color": "#bdadcd"
    },
    {
      "id": "canvas",
      "label": "Canvas",
      "icon": "✦",
      "color": "#ddb58d"
    },
    {
      "id": "palette",
      "label": "Palette",
      "icon": "◈",
      "color": "#9db5bf"
    },
    {
      "id": "notes",
      "label": "Notes",
      "icon": "≋",
      "color": "#c5c19d"
    }
  ],
  "activeId": "canvas",
  "size": 52,
  "magnification": 1.55,
  "background": "#27232dcc",
  "label": "Creative workspace"
}
```

## Usage example

```jsx
import MagnifyingDock from "./MagnifyingDock";

export default function Example() {
  return (
    <MagnifyingDock
      items={[{"id":"library","label":"Library","icon":"▧","color":"#bdadcd"},{"id":"canvas","label":"Canvas","icon":"✦","color":"#ddb58d"},{"id":"palette","label":"Palette","icon":"◈","color":"#9db5bf"},{"id":"notes","label":"Notes","icon":"≋","color":"#c5c19d"}]}
      activeId="canvas"
      size={52}
      magnification={1.55}
      background="#27232dcc"
      label="Creative workspace"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, label, icon?, color?, disabled? }. Icons accept React nodes; missing icons use the first label character. |
| onSelect | function | no | undefined | Called with (item, index) when an item is activated. |
| activeId | string | no | undefined | Optional active item id, marked with aria-current and a dot. |
| size | number | no | 48 | Base icon size in pixels. |
| magnification | number | no | 1.55 | Focused or hovered icon scale; neighbours grow by a smaller amount. |
| background | string | no | "#27232dcc" | Dock surface CSS colour, including alpha. |
| label | string | no | "Application dock" | Accessible group label. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
