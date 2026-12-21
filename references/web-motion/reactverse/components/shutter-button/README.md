# Shutter Button

- **Category:** Buttons
- **Tags:** Buttons, React, Animation
- **Page:** https://reactverse.dev/components/shutter-button
- **Source paths:** react `/ui-components/primitives/shutter-button/ShutterButton.js` · css `/ui-components/primitives/shutter-button/ShutterButton.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Alternating shutters close into a solid button face on hover or focus.

Alternating shutters close into a solid button face on hover or focus. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "children": "Explore the collection",
  "color": "#d9bda5",
  "background": "#27211d",
  "textColor": "#f3e7dc",
  "activeTextColor": "#26201b",
  "shutters": 6,
  "disabled": false
}
```

## Usage example

```jsx
import ShutterButton from "./ShutterButton";

export default function Example() {
  return (
    <ShutterButton
      children="Explore the collection"
      color="#d9bda5"
      background="#27211d"
      textColor="#f3e7dc"
      activeTextColor="#26201b"
      shutters={6}
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Action label or custom content. |
| color | string | no | "#d9bda5" | Shutter fill and focus colour. |
| background | string | no | "#27211d" | Resting background colour. |
| textColor | string | no | "#f3e7dc" | Resting text colour. |
| activeTextColor | string | no | "#26201b" | Text colour over the shutter fill. |
| shutters | number | no | 6 | Number of animated panels, from 2 to 12. |
| disabled | boolean | no | false | Disable the native button. |
| onClick | function | no | undefined | Native click handler. |
| type | "button" \| "submit" \| "reset" | no | "button" | Native button type. |
| ...rest | ButtonHTMLAttributes | no | undefined | Additional native attributes such as aria-label and form. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
