# Radial Menu

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/radial-menu
- **Source paths:** react `/ui-components/primitives/radial-menu/RadialMenu.js` · css `/ui-components/primitives/radial-menu/RadialMenu.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> Actions fan out around a central trigger.

Actions fan out around a central trigger. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "items": [
    {
      "id": "create",
      "label": "Create",
      "icon": "+"
    },
    {
      "id": "share",
      "label": "Share",
      "icon": "↗"
    },
    {
      "id": "save",
      "label": "Save",
      "icon": "◇"
    },
    {
      "id": "edit",
      "label": "Edit",
      "icon": "⌘"
    }
  ],
  "defaultOpen": true,
  "radius": 86,
  "startAngle": -90,
  "sweepAngle": 360,
  "buttonSize": 46,
  "accentColor": "#e1d1f3",
  "itemBackground": "#2c2635"
}
```

## Usage example

```jsx
import RadialMenu from "./RadialMenu";

export default function Example() {
  return (
    <RadialMenu
      items={[{"id":"create","label":"Create","icon":"+"},{"id":"share","label":"Share","icon":"↗"},{"id":"save","label":"Save","icon":"◇"},{"id":"edit","label":"Edit","icon":"⌘"}]}
      defaultOpen={true}
      radius={86}
      startAngle={-90}
      sweepAngle={360}
      buttonSize={46}
      accentColor="#e1d1f3"
      itemBackground="#2c2635"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, label, icon? }. Icons can be React nodes. Empty arrays render nothing. |
| open | boolean | no | undefined | Optional controlled expanded state. |
| defaultOpen | boolean | no | false | Initial expanded state when uncontrolled. |
| onOpenChange | function | no | undefined | Called with the requested expanded state. |
| onSelect | function | no | undefined | Called with (item, index) when an action is selected. |
| radius | number | no | 90 | Distance from the trigger to each action in pixels. |
| startAngle | string | no | -90 | Angle of the first action in degrees. |
| sweepAngle | number | no | 360 | Arc covered by the actions. 360 distributes them around a full circle. |
| buttonSize | number | no | 48 | Diameter of each button in pixels. |
| accentColor | string | no | "#e1d1f3" | Central trigger colour. |
| itemBackground | string | no | "#2c2635" | Action button background colour. |
| label | string | no | "Toggle actions" | Accessible trigger label. |
| triggerIcon | ReactNode | no | undefined | Optional React node for the trigger icon. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
