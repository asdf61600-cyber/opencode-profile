# Magnetic Button

- **Category:** Buttons
- **Tags:** Buttons, React, Animation
- **Page:** https://reactverse.dev/components/magnetic-button
- **Source paths:** react `/ui-components/primitives/magnetic-button/MagneticButton.js` · css `/ui-components/primitives/magnetic-button/MagneticButton.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A tactile button that follows the pointer with a soft pull.

A tactile button that follows the pointer with a soft pull. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "children": "Get in touch ↗",
  "strength": 20,
  "background": "#e7dffc",
  "color": "#241c36",
  "borderRadius": 32,
  "disabled": false
}
```

## Usage example

```jsx
import MagneticButton from "./MagneticButton";

export default function Example() {
  return (
    <MagneticButton
      children="Get in touch ↗"
      strength={20}
      background="#e7dffc"
      color="#241c36"
      borderRadius={32}
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Button contents, including text or icons. |
| strength | number | no | 16 | Maximum total pointer travel in pixels. |
| background | string | no | "#e7dffc" | CSS background for the button. |
| color | string | no | "#241c36" | Text colour. |
| borderRadius | number | no | 999 | Corner radius in pixels; large values create a pill. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
| disabled | boolean | no | false | Disable native button interaction. |
| onPointerMove | function | no | undefined | Standard native button event handler. |
| onPointerLeave | function | no | undefined | Standard native button event handler. |
| onBlur | function | no | undefined | Standard native button event handler. |
| onClick | (event) => void | no | undefined | Standard button click handler. All other native button props are forwarded. |
