# Corner Button

- **Category:** Buttons
- **Tags:** Buttons, React, Animation
- **Page:** https://reactverse.dev/components/corner-button
- **Source paths:** react `/ui-components/primitives/corner-button/CornerButton.js` · css `/ui-components/primitives/corner-button/CornerButton.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A clipped corner floods the button with colour as its arrow turns.

A clipped corner floods the button with colour as its arrow turns. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "children": "Explore the details",
  "color": "#d9ba94",
  "background": "#29221e",
  "inkColor": "#f2e4d2",
  "disabled": false
}
```

## Usage example

```jsx
import CornerButton from "./CornerButton";

export default function Example() {
  return (
    <CornerButton
      children="Explore the details"
      color="#d9ba94"
      background="#29221e"
      inkColor="#f2e4d2"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Button content. |
| color | string | no | "#dcc7ab" | Corner and expanded fill colour. |
| background | string | no | "#242021" | Initial background and expanded text colour. |
| inkColor | string | no | "#f0e6d9" | Initial label colour. |
| active | boolean | no | false | Optional forced expanded appearance; hover and focus also expand the fill. |
| disabled | boolean | no | false | Native disabled state. |
| type | string | no | "button" | Native button type: button, submit, or reset. |
| onClick | function | no | undefined | Native click handler. Other native button and accessibility props are forwarded. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
