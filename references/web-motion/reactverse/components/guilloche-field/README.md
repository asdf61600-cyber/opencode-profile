# Guilloche Field

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/guilloche-field
- **Source paths:** react `/ui-components/primitives/guilloche-field/GuillocheField.js` · css `/ui-components/primitives/guilloche-field/GuillocheField.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Fine engraved loops turn through an intricate geometric rosette.

Fine engraved loops turn through an intricate geometric rosette. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "color": "#c7ad7b",
  "background": "#191812",
  "petals": 9,
  "layers": 16,
  "speed": 60,
  "paused": false,
  "height": 420
}
```

## Usage example

```jsx
import GuillocheField from "./GuillocheField";

export default function Example() {
  return (
    <GuillocheField
      color="#c7ad7b"
      background="#191812"
      petals={9}
      layers={16}
      speed={60}
      paused={false}
      height={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#c7ad7b" | Engraved line and foreground colour. |
| background | string | no | "#191812" | Background surface. |
| petals | number | no | 9 | Number of lobes, from 3 to 18. |
| layers | number | no | 16 | Number of interlaced paths, from 3 to 32. |
| speed | number | no | 60 | Seconds per full rotation. |
| children | ReactNode | no | undefined | Optional foreground content. |
| height | number \| string | no | 420 | Reserved height of the effect. |
| paused | boolean | no | false | Pause the decorative animation. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
