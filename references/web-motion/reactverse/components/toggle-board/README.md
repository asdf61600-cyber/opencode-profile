# Toggle Board

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/toggle-board
- **Source paths:** react `/ui-components/primitives/toggle-board/ToggleBoard.js` · css `/ui-components/primitives/toggle-board/ToggleBoard.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A bank of tactile keys holds independent selections with illuminated indicators.

A bank of tactile keys holds independent selections with illuminated indicators. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "items": [
    {
      "value": "grain",
      "label": "Grain"
    },
    {
      "value": "bloom",
      "label": "Bloom"
    },
    {
      "value": "motion",
      "label": "Motion"
    },
    {
      "value": "depth",
      "label": "Depth"
    },
    {
      "value": "texture",
      "label": "Texture"
    },
    {
      "value": "light",
      "label": "Light"
    }
  ],
  "defaultValue": [
    "grain",
    "motion",
    "light"
  ],
  "columns": 3,
  "color": "#d7a877",
  "label": "Effects",
  "disabled": false
}
```

## Usage example

```jsx
import ToggleBoard from "./ToggleBoard";

export default function Example() {
  return (
    <ToggleBoard
      items={[{"value":"grain","label":"Grain"},{"value":"bloom","label":"Bloom"},{"value":"motion","label":"Motion"},{"value":"depth","label":"Depth"},{"value":"texture","label":"Texture"},{"value":"light","label":"Light"}]}
      defaultValue={["grain","motion","light"]}
      columns={3}
      color="#d7a877"
      label="Effects"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | Array<{ value, label, icon?, disabled? }> | no | [] | Options with unique values and optional icons or disabled states. |
| value | Array<string> | no | undefined | Controlled array of selected values. |
| defaultValue | Array<string> | no | [] | Initial selected values in uncontrolled mode. |
| onValueChange | function | no | undefined | Receives the complete next array of selected values. |
| columns | number | no | 3 | Number of columns, from 1 to 6. |
| color | string | no | "#d7a877" | Illuminated indicator and focus colour. |
| label | string | no | "Options" | Accessible group label. |
| disabled | boolean | no | false | Disable every key. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
