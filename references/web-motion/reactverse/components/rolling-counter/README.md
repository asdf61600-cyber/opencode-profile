# Rolling Counter

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/rolling-counter
- **Source paths:** react `/ui-components/primitives/rolling-counter/RollingCounter.js` · css `/ui-components/primitives/rolling-counter/RollingCounter.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> Numbers roll into place on individual digit reels.

Numbers roll into place on individual digit reels. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "value": 12840,
  "decimals": 0,
  "separator": ",",
  "decimalSeparator": ".",
  "prefix": "",
  "suffix": "",
  "duration": 900
}
```

## Usage example

```jsx
import RollingCounter from "./RollingCounter";

export default function Example() {
  return (
    <RollingCounter
      value={12840}
      decimals={0}
      separator=","
      decimalSeparator="."
      prefix=""
      suffix=""
      duration={900}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | number | no | 0 | The number to display. Non-finite numbers display zero. |
| decimals | number | no | 0 | Decimal places, clamped from 0 to 6. |
| separator | string | no | "," | Thousands separator. Use an empty string to disable grouping. |
| decimalSeparator | string | no | "." | Character between the integer and fraction. |
| prefix | string | no | "" | Text before the number. |
| suffix | string | no | "" | Text after the number. |
| duration | number | no | 900 | Digit transition duration in milliseconds. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
