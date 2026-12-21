# Ripple Field

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/ripple-field
- **Source paths:** react `/ui-components/primitives/ripple-field/RippleField.js` · css `/ui-components/primitives/ripple-field/RippleField.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> Concentric rings bloom from each pointer movement.

Concentric rings bloom from each pointer movement. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "children": "Make a ripple.",
  "color": "#cbb5e7",
  "background": "#19151e",
  "duration": 1800,
  "size": 360,
  "spacing": 65,
  "maxRipples": 8,
  "autoPlay": true,
  "minHeight": 400,
  "style": {
    "fontSize": 38,
    "letterSpacing": "-.05em"
  }
}
```

## Usage example

```jsx
import RippleField from "./RippleField";

export default function Example() {
  return (
    <RippleField
      children="Make a ripple."
      color="#cbb5e7"
      background="#19151e"
      duration={1800}
      size={360}
      spacing={65}
      maxRipples={8}
      autoPlay={true}
      minHeight={400}
      style={{"fontSize":38,"letterSpacing":"-.05em"}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#cbb5e7" | Colour of the concentric rings. |
| background | string | no | "#19151e" | Container background colour. |
| duration | number | no | 1800 | Ripple lifetime in milliseconds. |
| size | number | no | 360 | Maximum ripple diameter in pixels. |
| spacing | number | no | 65 | Pointer travel before creating another ripple, in pixels. |
| maxRipples | number | no | 8 | Maximum simultaneous ripples, capped at 20. |
| autoPlay | boolean | no | false | Create ripples automatically while visible. Disabled by default. |
| children | ReactNode | no | undefined | Optional foreground content. |
| minHeight | number \| string | no | 360 | Minimum height in pixels or a CSS length. The component can fill a taller parent. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
