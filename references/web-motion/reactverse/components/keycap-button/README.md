# Keycap Button

- **Category:** Buttons
- **Tags:** Buttons, React, Animation
- **Page:** https://reactverse.dev/components/keycap-button
- **Source paths:** react `/ui-components/primitives/keycap-button/KeycapButton.js` · css `/ui-components/primitives/keycap-button/KeycapButton.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A sculpted keycap compresses into its base with a satisfying press.

A sculpted keycap compresses into its base with a satisfying press. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "children": "Create",
  "hint": "↵",
  "color": "#ded7cb",
  "baseColor": "#8e8275",
  "inkColor": "#37302b",
  "depth": 7,
  "disabled": false,
  "style": {
    "fontSize": 17
  }
}
```

## Usage example

```jsx
import KeycapButton from "./KeycapButton";

export default function Example() {
  return (
    <KeycapButton
      children="Create"
      hint="↵"
      color="#ded7cb"
      baseColor="#8e8275"
      inkColor="#37302b"
      depth={7}
      disabled={false}
      style={{"fontSize":17}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Button content. |
| hint | ReactNode | no | undefined | Optional visual key hint. This does not register a keyboard shortcut. |
| color | string | no | "#ddd6ca" | Keycap surface colour. |
| baseColor | string | no | "#867c73" | Keycap base colour. |
| inkColor | string | no | "#37312e" | Inherited label colour. |
| depth | number | no | 7 | Unpressed travel height in pixels. |
| pressed | boolean | no | false | Optional visual pressed state; native pointer and keyboard pressing also work. |
| disabled | boolean | no | false | Native disabled state. |
| type | string | no | "button" | Native button type: button, submit, or reset. |
| onClick | function | no | undefined | Native click handler. Other native button and accessibility props are forwarded. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
