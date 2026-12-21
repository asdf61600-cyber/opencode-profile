# Petal Toggle

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/petal-toggle
- **Source paths:** react `/ui-components/primitives/petal-toggle/PetalToggle.js` · css `/ui-components/primitives/petal-toggle/PetalToggle.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A sculptural flower unfurls its petals as the switch turns on.

A sculptural flower unfurls its petals as the switch turns on. Supply your own content and customise the appearance with props. Copy the React file and CSS module; no extra packages are required.

## Demo props

```json
{
  "defaultChecked": true,
  "label": "Enable bloom",
  "color": "#deb78c",
  "inactiveColor": "#847a92",
  "size": 110,
  "disabled": false
}
```

## Usage example

```jsx
import PetalToggle from "./PetalToggle";

export default function Example() {
  return (
    <PetalToggle
      defaultChecked={true}
      label="Enable bloom"
      color="#deb78c"
      inactiveColor="#847a92"
      size={110}
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| checked | boolean | no | undefined | Optional controlled switch state. |
| defaultChecked | boolean | no | false | Initial uncontrolled switch state. |
| onCheckedChange | function | no | undefined | Called with the new boolean switch state. |
| label | string | no | "Toggle" | Accessible switch label. |
| disabled | boolean | no | false | Disable the native button. |
| color | string | no | "#deb78c" | Open petal colour. |
| inactiveColor | string | no | "#847a92" | Closed petal colour. |
| size | number | no | 80 | Flower size in pixels, with a minimum target of 44. |
| className | string | no | "" | Additional classes for the root element. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined size, typography, and appearance. |
