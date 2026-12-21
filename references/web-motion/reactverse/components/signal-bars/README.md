# Signal Bars

- **Category:** Feedback
- **Tags:** Feedback, React, Animation
- **Page:** https://reactverse.dev/components/signal-bars
- **Source paths:** react `/ui-components/primitives/signal-bars/SignalBars.js` · css `/ui-components/primitives/signal-bars/SignalBars.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Sculpted signal bars rise and fall in a staggered rhythmic wave.

Sculpted signal bars rise and fall in a staggered rhythmic wave. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "color": "#da967b",
  "count": 9,
  "size": 120,
  "duration": 1.6,
  "paused": false,
  "label": "Loading preview"
}
```

## Usage example

```jsx
import SignalBars from "./SignalBars";

export default function Example() {
  return (
    <SignalBars
      color="#da967b"
      count={9}
      size={120}
      duration={1.6}
      paused={false}
      label="Loading preview"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#da967b" | Bar colour. |
| count | number | no | 9 | Number of bars, clamped to 3 through 20. |
| size | number | no | 96 | Width and height in pixels. |
| duration | number | no | 1.6 | Animation cycle duration in seconds. |
| paused | boolean | no | false | Pause the animated wave. |
| label | string | no | "Loading" | Accessible status description. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
