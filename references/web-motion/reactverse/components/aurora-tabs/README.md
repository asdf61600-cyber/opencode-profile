# Aurora Tabs

- **Category:** Navigation
- **Tags:** Navigation, Tabs, Aurora, UI component
- **Page:** https://reactverse.dev/components/aurora-tabs
- **Source paths:** react `/ui-components/patterns/aurora-tabs/AuroraTabs.js` · css `/ui-components/patterns/aurora-tabs/AuroraTabs.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2025-01-20 · **Updated:** 2026-09-09

> A tab strip with a sliding active indicator.

Aurora Tabs gives you a compact, glowing tab row for navigation or feature switching. A soft aurora glow sits behind the pill-shaped track, and a sliding highlight smoothly follows the active tab while the whole strip tilts gently with pointer movement for a premium, interactive feel.

## Demo props

```json
{
  "tabs": [
    {
      "id": "overview",
      "label": "Overview"
    },
    {
      "id": "features",
      "label": "Features"
    },
    {
      "id": "performance",
      "label": "Performance"
    }
  ],
  "colors": [
    "#020617",
    "#22d3ee",
    "#a855f7"
  ],
  "intensity": 0.9,
  "tilt": 1,
  "minHeight": 96
}
```

## Usage example

```jsx
import AuroraTabs from "./AuroraTabs";

export default function Example() {
  return (
    <AuroraTabs
      tabs={[{"id":"overview","label":"Overview"},{"id":"features","label":"Features"},{"id":"performance","label":"Performance"}]}
      colors={["#020617","#22d3ee","#a855f7"]}
      intensity={0.9}
      tilt={1}
      minHeight={96}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| tabs | { id: string; label: string }[] | no | [] | Array of tab definitions. Each tab needs a stable id and a label to display in the row. |
| activeId | string | no | undefined | Optional controlled active tab id. When provided, the component treats this as the source of truth and calls onChange when tabs are clicked. |
| onChange | (id: string) => void | no | undefined | Called when the selection or field values change. |
| colors | string[] | no | ["#020617", "#22d3ee", "#a855f7"] | Array of up to three hex colors used for the canvas, aurora glow and highlight accents. |
| intensity | number | no | 0.9 | Overall strength of the aurora glow behind the tab row. Lower values feel more subtle, higher values feel more vivid. |
| tilt | number | no | 1 | How much the pill-shaped tab strip tilts in 3D as you move the pointer across the component. |
| minHeight | number \| string | no | 96 | Minimum height for the tabs container. Accepts a number (pixels) or any valid CSS height string. |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
