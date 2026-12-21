# Ribbon Tunnel

- **Category:** Backgrounds
- **Tags:** Backgrounds, React, Animation
- **Page:** https://reactverse.dev/components/ribbon-tunnel
- **Source paths:** react `/ui-components/primitives/ribbon-tunnel/RibbonTunnel.js` · css `/ui-components/primitives/ribbon-tunnel/RibbonTunnel.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Nested ribbons twist into a softly lit geometric tunnel.

Nested ribbons twist into a softly lit geometric tunnel. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "color": "#b8a0e8",
  "background": "#100e18",
  "count": 18,
  "speed": 16,
  "twist": 8,
  "paused": false,
  "height": 420
}
```

## Usage example

```jsx
import RibbonTunnel from "./RibbonTunnel";

export default function Example() {
  return (
    <RibbonTunnel
      color="#b8a0e8"
      background="#100e18"
      count={18}
      speed={16}
      twist={8}
      paused={false}
      height={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | string | no | "#b8a0e8" | Ribbon border colour. |
| background | string | no | "#100e18" | Surface behind the ribbons. |
| count | number | no | 18 | Number of nested ribbons, clamped to 3 through 40. |
| speed | number | no | 16 | Animation cycle duration in seconds. |
| twist | number | no | 8 | Rotation difference between successive ribbons in degrees. |
| children | ReactNode | no | undefined | Optional foreground content. |
| height | number \| string | no | 420 | Reserved height of the effect. |
| paused | boolean | no | false | Pause the decorative animation. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
