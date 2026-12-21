# Aurora Pill Button

- **Category:** Buttons
- **Tags:** Button, Pill button, Toggle, UI component
- **Page:** https://reactverse.dev/components/aurora-pill-button
- **Source paths:** react `/ui-components/primitives/aurora-pill-button/AuroraPillButton.js` · css `/ui-components/primitives/aurora-pill-button/AuroraPillButton.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2025-01-20 · **Updated:** 2026-09-09

> A pill button with a cursor-following highlight.

Aurora Pill Button is a reusable, glassy pill-style button with a soft glow and hover lift. It’s perfect for view toggles, chip-like filters, and secondary CTAs where you want motion and depth without overpowering primary actions.

## Demo props

```json
{
  "children": "Preview",
  "isActive": false
}
```

## Usage example

```jsx
import AuroraPillButton from "./AuroraPillButton";

export default function Example() {
  return (
    <AuroraPillButton
      children="Preview"
      isActive={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | React.ReactNode | no | undefined | Your content. No demo content is rendered by default. |
| isActive | boolean | no | false | Whether the button should render in its active state, with a stronger glow and slight lift. |
| className | string | no | "" | Additional CSS class names, merged with base component styles. |
| accentColor | string | no | "#c4bbff" | Accent Color. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
| onPointerMove | function | no | undefined | Optional caller pointer-move handler. |
| onPointerLeave | function | no | undefined | Optional caller pointer-leave handler. |
