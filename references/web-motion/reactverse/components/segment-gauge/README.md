# Segment Gauge

- **Category:** Feedback
- **Tags:** Feedback, React, Animation
- **Page:** https://reactverse.dev/components/segment-gauge
- **Source paths:** react `/ui-components/primitives/segment-gauge/SegmentGauge.js` · css `/ui-components/primitives/segment-gauge/SegmentGauge.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Fine radial segments illuminate around a precise numeric readout.

Fine radial segments illuminate around a precise numeric readout. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "value": 72,
  "min": 0,
  "max": 100,
  "segments": 36,
  "label": "Capacity",
  "unit": "%",
  "color": "#d5b37e",
  "trackColor": "#3a352d",
  "size": 260
}
```

## Usage example

```jsx
import SegmentGauge from "./SegmentGauge";

export default function Example() {
  return (
    <SegmentGauge
      value={72}
      min={0}
      max={100}
      segments={36}
      label="Capacity"
      unit="%"
      color="#d5b37e"
      trackColor="#3a352d"
      size={260}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | number | no | 0 | Current measurement. |
| min | number | no | 0 | Lower bound. |
| max | number | no | 100 | Upper bound. |
| segments | number | no | 36 | Number of radial marks, from 8 to 80. |
| label | string | no | "Progress" | Visible and accessible meter label. |
| unit | string | no | "" | Visible suffix next to the value. |
| formatValue | function | no | undefined | Formats visible and accessible value text. |
| color | string | no | "#d5b37e" | Active segment colour. |
| trackColor | string | no | "#3a352d" | Inactive segment colour. |
| size | number | no | 240 | Width in pixels, constrained by the container. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
