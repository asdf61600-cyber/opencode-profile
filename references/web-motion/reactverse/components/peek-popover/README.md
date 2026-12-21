# Peek Popover

- **Category:** Overlays
- **Tags:** Overlays, React, Animation
- **Page:** https://reactverse.dev/components/peek-popover
- **Source paths:** react `/ui-components/primitives/peek-popover/PeekPopover.js` · css `/ui-components/primitives/peek-popover/PeekPopover.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A compact disclosure opens into a softly hinged floating surface.

A compact disclosure opens into a softly hinged floating surface. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "trigger": "Studio notes",
  "children": "Made to be explored.\n\nA small space for useful context, links, or a little more detail.",
  "defaultOpen": true,
  "label": "Studio notes",
  "color": "#d9b89c",
  "background": "#302720",
  "placement": "bottom",
  "disabled": false
}
```

## Usage example

```jsx
import PeekPopover from "./PeekPopover";

export default function Example() {
  return (
    <PeekPopover
      trigger="Studio notes"
      children="Made to be explored.\n\nA small space for useful context, links, or a little more detail."
      defaultOpen={true}
      label="Studio notes"
      color="#d9b89c"
      background="#302720"
      placement="bottom"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| trigger | ReactNode | no | undefined | Content of the disclosure button. |
| children | ReactNode | no | undefined | Popover content, including links and controls. |
| open | boolean | no | undefined | Controlled disclosure state. |
| defaultOpen | boolean | no | false | Initial uncontrolled state. |
| onOpenChange | function | no | undefined | Receives the requested open state. |
| label | string | no | "Details" | Accessible panel name and fallback trigger label. |
| color | string | no | "#d9b89c" | Text and border colour. |
| background | string | no | "#302720" | Surface colour. |
| placement | "top" \| "bottom" | no | "bottom" | Side of the trigger on which the panel appears. |
| disabled | boolean | no | false | Disable the trigger. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
