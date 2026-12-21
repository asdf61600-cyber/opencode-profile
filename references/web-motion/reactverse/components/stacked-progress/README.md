# Stacked Progress

- **Category:** Feedback
- **Tags:** Feedback, React, Animation
- **Page:** https://reactverse.dev/components/stacked-progress
- **Source paths:** react `/ui-components/primitives/stacked-progress/StackedProgress.js` · css `/ui-components/primitives/stacked-progress/StackedProgress.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Coloured segments show a composition with a fine texture and a compact legend.

Coloured segments show a composition with a fine texture and a compact legend. Supply your own content and adjust the appearance through props. Includes reduced-motion support and requires only React and its CSS module.

## Demo props

```json
{
  "items": [
    {
      "id": "design",
      "label": "Design",
      "value": 42,
      "color": "#c1a6d6"
    },
    {
      "id": "build",
      "label": "Build",
      "value": 28,
      "color": "#7e9aa8"
    },
    {
      "id": "review",
      "label": "Review",
      "value": 16,
      "color": "#d7ae85"
    }
  ],
  "total": 100,
  "label": "Project allocation",
  "valueLabel": "86 / 100",
  "height": 42,
  "gap": 6,
  "background": "#29222e",
  "showLegend": true
}
```

## Usage example

```jsx
import StackedProgress from "./StackedProgress";

export default function Example() {
  return (
    <StackedProgress
      items={[{"id":"design","label":"Design","value":42,"color":"#c1a6d6"},{"id":"build","label":"Build","value":28,"color":"#7e9aa8"},{"id":"review","label":"Review","value":16,"color":"#d7ae85"}]}
      total={100}
      label="Project allocation"
      valueLabel="86 / 100"
      height={42}
      gap={6}
      background="#29222e"
      showLegend={true}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id?, label, value, color? }. Negative and nonnumeric values occupy no width. |
| total | number | no | undefined | Capacity; values larger than capacity expand the capacity to their sum. |
| label | string | no | "" | Optional visible heading and group label. |
| valueLabel | string | no | "" | Optional caller-formatted value shown beside the heading. |
| height | number \| string | no | 38 | Bar height in pixels. |
| gap | number | no | 5 | Gap between segments in pixels. |
| background | string | no | "#27222c" | Unused capacity colour. |
| showLegend | boolean | no | true | Show item labels and raw values beneath the bar. |
| onSegmentClick | function | no | undefined | Optional callback (item, index); providing it makes each positive segment a keyboard-accessible button. |
| className | string | no | "" | Additional CSS classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography, and visual overrides. |
