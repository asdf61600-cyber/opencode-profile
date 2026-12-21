# Password Input

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/password-input
- **Source paths:** react `/ui-components/primitives/password-input/PasswordInput.js` · css `/ui-components/primitives/password-input/PasswordInput.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A recessed password field pairs a reveal control with an optional strength indicator.

A recessed password field pairs a reveal control with an optional strength indicator. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "defaultValue": "studio-example",
  "label": "Password",
  "placeholder": "Enter your password",
  "showLabel": "Show password",
  "hideLabel": "Hide password",
  "strength": 3,
  "strengthLabel": "Example strength indicator",
  "color": "#baafce",
  "disabled": false,
  "required": false,
  "autoComplete": "new-password"
}
```

## Usage example

```jsx
import PasswordInput from "./PasswordInput";

export default function Example() {
  return (
    <PasswordInput
      defaultValue="studio-example"
      label="Password"
      placeholder="Enter your password"
      showLabel="Show password"
      hideLabel="Hide password"
      strength={3}
      strengthLabel="Example strength indicator"
      color="#baafce"
      disabled={false}
      required={false}
      autoComplete="new-password"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | string | no | undefined | Controlled password value. |
| defaultValue | string | no | "" | Initial uncontrolled value. |
| onValueChange | function | no | undefined | Receives the entered value. |
| label | string | no | "Password" | Visible input label. |
| placeholder | string | no | "" | Input placeholder. |
| showLabel | string | no | "Show password" | Hidden-state reveal button label. |
| hideLabel | string | no | "Hide password" | Visible-state reveal button label. |
| strength | number | no | undefined | Optional caller-calculated strength display from zero to four. |
| strengthLabel | string | no | undefined | Optional explanation associated with the input. |
| color | string | no | "#baafce" | Accent and strength colour. |
| disabled | boolean | no | false | Disable input and reveal control. |
| required | boolean | no | false | Mark the native input as required. |
| name | string | no | undefined | Native form field name. |
| autoComplete | string | no | "current-password" | Native autocomplete hint. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
