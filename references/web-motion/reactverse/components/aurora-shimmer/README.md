# Aurora Shimmer

- **Category:** Buttons
- **Tags:** Button, Primary button, CTA, UI component
- **Page:** https://reactverse.dev/components/aurora-shimmer
- **Source paths:** react `/ui-components/primitives/aurora-shimmer/AuroraShimmer.js` · css `/ui-components/primitives/aurora-shimmer/AuroraShimmer.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2025-01-01 · **Updated:** 2026-09-09

> A coloured button with a light sweep on hover.

Aurora Shimmer is a statement button for modern interfaces. It uses layered gradients and motion to create a premium, neon-glow effect that works beautifully on dark or light backgrounds while staying fully accessible.

## Demo props

```json
{
  "label": "Launch Reactverse",
  "variant": "primary",
  "size": "md"
}
```

## Usage example

```jsx
import AuroraShimmer from "./AuroraShimmer";

export default function Example() {
  return (
    <AuroraShimmer
      label="Launch Reactverse"
      variant="primary"
      size="md"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| label | string | no | "Click me" | Accessible or visible label for this component. |
| variant | 'primary' \| 'secondary' | no | "primary" | Visual style of the button. |
| size | 'sm' \| 'md' \| 'lg' | no | "md" | Size of the button. |
| onClick | function | no | undefined | Click handler function. |
| accentColor | string | no | "#b5f5d1" | Accent Color. |
| textColor | string | no | "#14271b" | Text Color. |
| borderRadius | number | no | 10 | Border Radius. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
| children | ReactNode | no | undefined | Your content. No demo content is rendered by default. |
| className | string | no | "" | Additional CSS class names, merged with base component styles. |
