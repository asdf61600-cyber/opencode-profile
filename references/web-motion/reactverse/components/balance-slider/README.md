# Balance Slider

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/balance-slider
- **Source paths:** react `/ui-components/primitives/balance-slider/BalanceSlider.js` · css `/ui-components/primitives/balance-slider/BalanceSlider.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A brass beam tilts as a weighted slider moves across its scale.

A brass beam tilts as a weighted slider moves across its scale. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "defaultValue": 65,
  "min": 0,
  "max": 100,
  "step": 1,
  "label": "Balance",
  "color": "#ddba80",
  "showValue": true,
  "disabled": false
}
```

## Usage example

```jsx
import BalanceSlider from "./BalanceSlider";

export default function Example() {
  return (
    <BalanceSlider
      defaultValue={65}
      min={0}
      max={100}
      step={1}
      label="Balance"
      color="#ddba80"
      showValue={true}
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | number | no | undefined | Controlled numeric value. |
| defaultValue | number | no | 50 | Initial uncontrolled value. |
| onValueChange | function | no | undefined | Receives the numeric slider value. |
| min | number | no | 0 | Minimum value. |
| max | number | no | 100 | Maximum value. |
| step | number | no | 1 | Native range input step size. |
| label | string | no | "Balance" | Visible and accessible input label. |
| color | string | no | "#ddba80" | Metal and slider colour. |
| disabled | boolean | no | false | Disable the native range input. |
| showValue | boolean | no | true | Show the current numeric value. |
| formatValue | function | no | undefined | Formats the displayed value without changing the numeric input. |
| name | string | no | undefined | Form field name. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
