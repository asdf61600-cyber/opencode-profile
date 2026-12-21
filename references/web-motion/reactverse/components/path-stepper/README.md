# Path Stepper

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/path-stepper
- **Source paths:** react `/ui-components/primitives/path-stepper/PathStepper.js` · css `/ui-components/primitives/path-stepper/PathStepper.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Numbered stops connect into a clean vertical route with completed and current states.

Numbered stops connect into a clean vertical route with completed and current states. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "items": [
    {
      "id": "idea",
      "label": "The idea",
      "description": "Give it a starting point."
    },
    {
      "id": "form",
      "label": "The form",
      "description": "Find the right shape."
    },
    {
      "id": "finish",
      "label": "The finish",
      "description": "Make the details count."
    }
  ],
  "defaultIndex": 1,
  "color": "#b1c5cc",
  "label": "Design progress"
}
```

## Usage example

```jsx
import PathStepper from "./PathStepper";

export default function Example() {
  return (
    <PathStepper
      items={[{"id":"idea","label":"The idea","description":"Give it a starting point."},{"id":"form","label":"The form","description":"Find the right shape."},{"id":"finish","label":"The finish","description":"Make the details count."}]}
      defaultIndex={1}
      color="#b1c5cc"
      label="Design progress"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | Array<{ id?, label, description?, disabled? }> | no | [] | Ordered step labels, descriptions and optional disabled states. |
| activeIndex | number | no | undefined | Controlled current step index. |
| defaultIndex | number | no | 0 | Initial uncontrolled step index. |
| onStepChange | function | no | undefined | Receives the selected index and item. |
| color | string | no | "#b1c5cc" | Completed and current step colour. |
| label | string | no | "Progress" | Accessible navigation label. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
