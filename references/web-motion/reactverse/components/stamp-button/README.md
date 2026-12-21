# Stamp Button

- **Category:** Buttons
- **Tags:** Buttons, React, Animation
- **Page:** https://reactverse.dev/components/stamp-button
- **Source paths:** react `/ui-components/primitives/stamp-button/StampButton.js` · css `/ui-components/primitives/stamp-button/StampButton.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A raised rubber-stamp button leaves a fading outline when pressed.

A raised rubber-stamp button leaves a fading outline when pressed. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "children": "Make your mark",
  "color": "#c7755d",
  "background": "#231917",
  "disabled": false
}
```

## Usage example

```jsx
import StampButton from "./StampButton";

export default function Example() {
  return (
    <StampButton
      children="Make your mark"
      color="#c7755d"
      background="#231917"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Button label or icon. |
| color | string | no | "#c7755d" | Ink, border and focus colour. |
| background | string | no | "#231917" | Button face colour. |
| disabled | boolean | no | false | Disable interaction. |
| type | "button" \| "submit" \| "reset" | no | "button" | Native button type. |
| onClick | function | no | undefined | Native click callback. |
| ...rest | ButtonHTMLAttributes | no | undefined | Other native button attributes, including aria-label and form. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
