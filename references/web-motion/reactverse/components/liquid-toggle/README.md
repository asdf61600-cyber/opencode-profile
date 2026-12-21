# Liquid Toggle

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/liquid-toggle
- **Source paths:** react `/ui-components/primitives/liquid-toggle/LiquidToggle.js` · css `/ui-components/primitives/liquid-toggle/LiquidToggle.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A soft switch with a liquid trail behind its moving thumb.

A soft switch with a liquid trail behind its moving thumb. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "defaultChecked": true,
  "label": "Stay curious",
  "activeColor": "#c6b3df",
  "inactiveColor": "#39313f",
  "thumbColor": "#f7f0fc",
  "disabled": false,
  "size": 1.15
}
```

## Usage example

```jsx
import LiquidToggle from "./LiquidToggle";

export default function Example() {
  return (
    <LiquidToggle
      defaultChecked={true}
      label="Stay curious"
      activeColor="#c6b3df"
      inactiveColor="#39313f"
      thumbColor="#f7f0fc"
      disabled={false}
      size={1.15}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| checked | boolean | no | undefined | Optional controlled checked state. |
| defaultChecked | boolean | no | false | Initial checked state when uncontrolled. |
| onChange | function | no | undefined | Called with the new boolean checked state. |
| label | string | no | "" | Visible and accessible switch label. |
| activeColor | string | no | "#c6b3df" | Track colour when checked. |
| inactiveColor | string | no | "#39313f" | Track colour when unchecked. |
| thumbColor | string | no | "#f7f0fc" | Moving thumb and liquid trail colour. |
| disabled | boolean | no | false | Disable native checkbox interaction. |
| size | number | no | 1 | Visual scale multiplier, clamped from 0.6 to 2. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
