# Morph Button

- **Category:** Buttons
- **Tags:** Buttons, React, Animation
- **Page:** https://reactverse.dev/components/morph-button
- **Source paths:** react `/ui-components/primitives/morph-button/MorphButton.js` · css `/ui-components/primitives/morph-button/MorphButton.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> An action label contracts into a circular loader and resolves to a checkmark.

An action label contracts into a circular loader and resolves to a checkmark. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "children": "Save changes",
  "status": "idle",
  "loadingLabel": "Saving changes",
  "successLabel": "Changes saved",
  "color": "#b8c1d4",
  "textColor": "#252b37",
  "width": 190,
  "disabled": false
}
```

## Usage example

```jsx
import MorphButton from "./MorphButton";

export default function Example() {
  return (
    <MorphButton
      children="Save changes"
      status="idle"
      loadingLabel="Saving changes"
      successLabel="Changes saved"
      color="#b8c1d4"
      textColor="#252b37"
      width={190}
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Idle action label. |
| status | "idle" \| "loading" \| "success" | no | "idle" | Caller-controlled visual state. |
| loadingLabel | string | no | "Loading" | Accessible loading-state label. |
| successLabel | string | no | "Completed" | Accessible success-state label. |
| color | string | no | "#b8c1d4" | Button surface colour. |
| textColor | string | no | "#252b37" | Label and icon colour. |
| width | number | no | 190 | Resting button width in pixels. |
| disabled | boolean | no | false | Disable the button independently of status. |
| onClick | function | no | undefined | Native click handler. |
| type | "button" \| "submit" \| "reset" | no | "button" | Native button type. |
| ...rest | ButtonHTMLAttributes | no | undefined | Additional native attributes such as aria-label and form. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
