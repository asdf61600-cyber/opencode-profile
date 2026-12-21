# Disperse Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/disperse-text
- **Source paths:** react `/ui-components/primitives/disperse-text/DisperseText.js` · css `/ui-components/primitives/disperse-text/DisperseText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Letters break formation on hover, then settle back into line.

Letters break formation on hover, then settle back into line. Configure the appearance and supply your own content through props. Motion respects reduced-motion preferences. Copy the React file and its CSS module; no extra dependencies are needed.

## Demo props

```json
{
  "text": "BREAK FORM",
  "distance": 22,
  "rotation": 18,
  "duration": 650,
  "color": "#ebdcca",
  "style": {
    "fontSize": 56
  }
}
```

## Usage example

```jsx
import DisperseText from "./DisperseText";

export default function Example() {
  return (
    <DisperseText
      text="BREAK FORM"
      distance={22}
      rotation={18}
      duration={650}
      color="#ebdcca"
      style={{"fontSize":56}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to scatter. Accessible text is announced once. |
| distance | number | no | 25 | Maximum displacement in pixels. |
| rotation | number | no | 18 | Maximum rotation in degrees. |
| duration | number | no | 650 | Scatter and return transition duration in milliseconds. |
| color | string | no | "inherit" | Text colour. |
| active | boolean | no | undefined | Optional controlled scatter state; otherwise pointer hover or keyboard focus activates it. |
| className | string | no | "" | Additional classes merged with component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
