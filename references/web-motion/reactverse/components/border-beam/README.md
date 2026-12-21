# Border Beam

- **Category:** Cards
- **Tags:** Cards, CSS, Animation
- **Page:** https://reactverse.dev/components/border-beam
- **Source paths:** react `/ui-components/primitives/border-beam/BorderBeam.js` · css `/ui-components/primitives/border-beam/BorderBeam.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A moving gradient border around your content.

A luminous beam that travels around your content. Subtle movement, a striking first impression. The component uses only React and a local CSS module. All content is supplied by the caller, and motion respects reduced-motion preferences.

## Demo props

```json
{
  "children": "Border Beam",
  "color": "#ddd3ff",
  "secondaryColor": "#7864e1",
  "duration": 6,
  "borderWidth": 1,
  "borderRadius": 16
}
```

## Usage example

```jsx
import BorderBeam from "./BorderBeam";

export default function Example() {
  return (
    <BorderBeam
      children="Border Beam"
      color="#ddd3ff"
      secondaryColor="#7864e1"
      duration={6}
      borderWidth={1}
      borderRadius={16}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | ReactNode | no | undefined | Your content. No demo content is rendered by default. |
| color | string | no | "#b5f5d1" | Beam color |
| secondaryColor | string | no | "#7c83ff" | Trail color |
| duration | number | no | 6 | Duration |
| borderWidth | number | no | 1 | Border width |
| borderRadius | number | no | 16 | Content supplied by your application. |
| className | string | no | "" | Additional CSS class names, merged with base component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
