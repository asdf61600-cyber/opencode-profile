# Split Flap Text

- **Category:** Text Effects
- **Tags:** Text Effects, React, Animation
- **Page:** https://reactverse.dev/components/split-flap-text
- **Source paths:** react `/ui-components/primitives/split-flap-text/SplitFlapText.js` · css `/ui-components/primitives/split-flap-text/SplitFlapText.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Mechanical letter tiles flip in sequence as the message changes.

Mechanical letter tiles flip in sequence as the message changes. Supply your own content and adjust the appearance with props. Motion respects reduced-motion preferences. Copy the React file and CSS module; no extra packages are needed.

## Demo props

```json
{
  "phrases": [
    "CREATE",
    "EXPLORE",
    "REPEAT"
  ],
  "interval": 3000,
  "paused": false,
  "color": "#e8dfcf",
  "background": "#302c26",
  "duration": 550,
  "stagger": 70,
  "gap": 5,
  "style": {
    "fontSize": 54
  }
}
```

## Usage example

```jsx
import SplitFlapText from "./SplitFlapText";

export default function Example() {
  return (
    <SplitFlapText
      phrases={["CREATE","EXPLORE","REPEAT"]}
      interval={3000}
      paused={false}
      color="#e8dfcf"
      background="#302c26"
      duration={550}
      stagger={70}
      gap={5}
      style={{"fontSize":54}}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| text | string | no | "" | Text to show when phrases is empty. Updating this prop triggers the flip. |
| phrases | string[] | no | [] | Optional array of strings to rotate through. An empty array uses text. |
| interval | number | no | 3000 | Delay between messages in milliseconds. Zero stops automatic changes; a positive value is clamped to allow each flip to finish. |
| paused | boolean | no | false | Pause automatic phrase changes. Explicit text updates still render. |
| color | string | no | "#ede5d7" | Letter colour. |
| background | string | no | "#292622" | Tile surface colour. |
| duration | number | no | 550 | Individual split-flap flip duration in milliseconds. |
| stagger | number | no | 60 | Delay between adjacent tiles in milliseconds. |
| gap | number | no | 5 | Gap between tiles in pixels. |
| className | string | no | "" | Additional classes merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing, typography, and appearance. |
