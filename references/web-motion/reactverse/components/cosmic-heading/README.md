# Cosmic Heading

- **Category:** Text Effects
- **Tags:** Text, Hero, UI component
- **Page:** https://reactverse.dev/components/cosmic-heading
- **Source paths:** react `/ui-components/primitives/cosmic-heading/CosmicHeading.js` · css `/ui-components/primitives/cosmic-heading/CosmicHeading.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2025-01-22 · **Updated:** 2026-09-09

> Text that changes weight near the pointer.

Cosmic Heading turns a simple hero title into a modern, interactive text effect. It uses a variable font to subtly re-weight individual letters based on pointer proximity, layered over a soft gradient fill. The result feels cinematic and reactive while staying clean and legible for real product hero sections.

## Demo props

```json
{
  "text": "React components from the cosmic frontier"
}
```

## Usage example

```jsx
import CosmicHeading from "./CosmicHeading";

export default function Example() {
  return (
    <CosmicHeading
      text="React components from the cosmic frontier"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Main heading text to render with the gradient + variable-font proximity effect. |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
