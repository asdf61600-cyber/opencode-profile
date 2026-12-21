# Nebula Modal

- **Category:** Overlays
- **Tags:** Modal, Overlay, WebGL, Glass, UI component
- **Page:** https://reactverse.dev/components/nebula-modal
- **Source paths:** react `/ui-components/patterns/nebula-modal/NebulaModal.js` · css `/ui-components/patterns/nebula-modal/NebulaModal.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2025-01-20 · **Updated:** 2026-09-09

> A controlled dialog with a soft coloured backdrop.

A responsive dialog with a blurred backdrop and a subtle color wash. Control open and onClose from your application, supply your own content, and wire up the action callbacks. Native dialog behavior handles focus trapping and restores focus to the trigger.

## Demo props

```json
{
  "title": "Make room for something great.",
  "subtitle": "Ready for your next chapter?",
  "body": "Bring your ideas together in one space. You can change these settings at any time.",
  "primaryLabel": "Continue",
  "secondaryLabel": "Cancel",
  "colors": [
    "#101218",
    "#7c83ff",
    "#b5f5d1"
  ],
  "intensity": 0.9,
  "minHeight": 280
}
```

## Usage example

```jsx
import NebulaModal from "./NebulaModal";

export default function Example() {
  return (
    <NebulaModal
      title="Make room for something great."
      subtitle="Ready for your next chapter?"
      body="Bring your ideas together in one space. You can change these settings at any time."
      primaryLabel="Continue"
      secondaryLabel="Cancel"
      colors={["#101218","#7c83ff","#b5f5d1"]}
      intensity={0.9}
      minHeight={280}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| open | boolean | no | false | Whether the dialog is open. Control this state in your application. |
| onClose | function | no | undefined | Called on Escape, backdrop click, or the close button. Set open to false. |
| title | string | no | "" | Main title text shown at the top of the modal card. |
| subtitle | string | no | "" | Optional supporting line shown just under the title, useful for a short explanation or tagline. |
| body | string | no | "" | Body copy inside the modal. In real usage this would often hold a short paragraph describing the action or message. |
| children | ReactNode | no | undefined | Your content. No demo content is rendered by default. |
| primaryLabel | string | no | "" | Primary action label. Use an empty string to hide the action. |
| secondaryLabel | string | no | "" | Label for the secondary action button, useful for cancel or dismiss actions. |
| onPrimaryClick | function | no | undefined | Called when the primary action is pressed; receives current values for forms. |
| onSecondaryClick | function | no | undefined | Called when the secondary action is pressed; receives current values for forms. |
| colors | string[] | no | ["#101218", "#7c83ff", "#b5f5d1"] | Array of up to three hex colors used to paint the nebula glow behind the modal card. |
| intensity | number | no | .9 | Overall brightness and strength of the nebula glow. Lower values keep the effect more subtle. |
| minHeight | number \| string | no | 260 | Minimum height for the modal container. Accepts a number (pixels) or any valid CSS height string. |
| closeLabel | string | no | "Close dialog" | Accessible label for the dialog close button. |
| className | string | no | "" | Additional CSS class names, merged with base component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
