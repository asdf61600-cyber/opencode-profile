# Hold Button

- **Category:** Buttons
- **Tags:** Buttons, React, Animation
- **Page:** https://reactverse.dev/components/hold-button
- **Source paths:** react `/ui-components/primitives/hold-button/HoldButton.js` · css `/ui-components/primitives/hold-button/HoldButton.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> Press and hold as a progress fill builds toward confirmation.

Press and hold as a progress fill builds toward confirmation. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "children": "Hold to confirm",
  "completedLabel": "All done",
  "holdDuration": 1200,
  "resetAfter": 2200,
  "accentColor": "#d8c3ee",
  "background": "#292330",
  "color": "#eee8f4",
  "disabled": false
}
```

## Usage example

```jsx
import HoldButton from "./HoldButton";

export default function Example() {
  return (
    <HoldButton
      children="Hold to confirm"
      completedLabel="All done"
      holdDuration={1200}
      resetAfter={2200}
      accentColor="#d8c3ee"
      background="#292330"
      color="#eee8f4"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Button content before completion. |
| completedLabel | ReactNode | no | "Confirmed" | Content displayed after the hold completes. |
| holdDuration | number | no | 1200 | Required hold duration in milliseconds, with a minimum of 100. |
| onComplete | function | no | undefined | Called once after a full hold. Releasing early or leaving the button cancels. |
| resetAfter | number | no | 2000 | Milliseconds before allowing another hold. Zero keeps the completed state. |
| accentColor | string | no | "#d8c3ee" | Progress fill colour. |
| background | string | no | "#292330" | Button background. |
| color | string | no | "#eee8f4" | Button text colour. |
| disabled | boolean | no | false | Disable holding. Space and Enter support keyboard activation. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
