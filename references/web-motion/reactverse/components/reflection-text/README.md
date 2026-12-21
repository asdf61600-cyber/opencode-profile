# Reflection Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/reflection-text
- **Source paths:** react `/ui-components/primitives/reflection-text/ReflectionText.js` · css `/ui-components/primitives/reflection-text/ReflectionText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Crisp typography meets a soft, fading reflection beneath the baseline.

Crisp typography meets a soft, fading reflection beneath the baseline. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "text": "Still waters.",
  "color": "#d9d2df",
  "reflectionOpacity": 0.3,
  "distance": 8
}
```

## Usage example

```jsx
import ReflectionText from "./ReflectionText";

export default function Example() {
  return (
    <ReflectionText
      text="Still waters."
      color="#d9d2df"
      reflectionOpacity={0.3}
      distance={8}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to display and reflect. |
| color | string | no | "#d9d2df" | Text and reflection colour. |
| reflectionOpacity | number | no | 0.3 | Reflected text opacity from zero to one. |
| distance | number | no | 8 | Space between the original text and reflection in pixels. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
