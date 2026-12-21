# Range Window

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/range-window
- **Source paths:** react `/ui-components/primitives/range-window/RangeWindow.js` · css `/ui-components/primitives/range-window/RangeWindow.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Two machined handles define a highlighted interval on a recessed track.

Two machined handles define a highlighted interval on a recessed track. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "defaultValue": [
    25,
    75
  ],
  "min": 0,
  "max": 100,
  "step": 1,
  "label": "Exposure window",
  "lowerLabel": "Minimum exposure",
  "upperLabel": "Maximum exposure",
  "color": "#c6abd7",
  "disabled": false
}
```

## Usage example

```jsx
import RangeWindow from "./RangeWindow";

export default function Example() {
  return (
    <RangeWindow
      defaultValue={[25,75]}
      min={0}
      max={100}
      step={1}
      label="Exposure window"
      lowerLabel="Minimum exposure"
      upperLabel="Maximum exposure"
      color="#c6abd7"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | [number, number] | no | undefined | Controlled lower and upper values. |
| defaultValue | [number, number] | no | [25, 75] | Initial uncontrolled interval. |
| onValueChange | function | no | undefined | Receives the next lower and upper values. |
| min | number | no | 0 | Minimum permitted value. |
| max | number | no | 100 | Maximum permitted value. |
| step | number | no | 1 | Native range step size. |
| label | string | no | "Range" | Visible and accessible group label. |
| lowerLabel | string | no | "Minimum" | Accessible lower-handle label. |
| upperLabel | string | no | "Maximum" | Accessible upper-handle label. |
| color | string | no | "#c6abd7" | Handle, interval and focus colour. |
| disabled | boolean | no | false | Disable both range inputs. |
| formatValue | function | no | undefined | Formats visible values and accessible value text. |
| name | string | no | undefined | Optional base name for hidden min and max form fields. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
