# Spotlight Card

- **Category:** Cards
- **Tags:** Cards, CSS, Animation
- **Page:** https://reactverse.dev/components/spotlight-card
- **Source paths:** react `/ui-components/primitives/spotlight-card/SpotlightCard.js` · css `/ui-components/primitives/spotlight-card/SpotlightCard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A soft highlight that follows the pointer across your card.

A soft spotlight that follows your cursor. Give any content a moment in the light. The component uses only React and a local CSS module. All content is supplied by the caller, and motion respects reduced-motion preferences.

## Demo props

```json
{
  "children": "Hover here.",
  "spotlightColor": "#b8a7ed",
  "radius": 320,
  "intensity": 0.16
}
```

## Usage example

```jsx
import SpotlightCard from "./SpotlightCard";

export default function Example() {
  return (
    <SpotlightCard
      children="Hover here."
      spotlightColor="#b8a7ed"
      radius={320}
      intensity={0.16}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Your content. No demo content is rendered by default. |
| spotlightColor | string | no | "#b5f5d1" | Spotlight color |
| radius | number | no | 320 | Spotlight radius |
| intensity | number | no | 0.16 | Glow intensity |
| className | string | no | "" | Additional CSS class names, merged with base component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
| onPointerMove | function | no | undefined | Optional caller pointer-move handler. |
| onPointerLeave | function | no | undefined | Optional caller pointer-leave handler. |
