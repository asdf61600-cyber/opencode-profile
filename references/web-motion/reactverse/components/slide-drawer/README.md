# Slide Drawer

- **Category:** Overlays
- **Tags:** Overlays, React, Animation
- **Page:** https://reactverse.dev/components/slide-drawer
- **Source paths:** react `/ui-components/primitives/slide-drawer/SlideDrawer.js` · css `/ui-components/primitives/slide-drawer/SlideDrawer.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A full-height side panel slides over a softened backdrop with native modal focus.

A full-height side panel slides over a softened backdrop with native modal focus. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "trigger": "Open studio notes",
  "title": "Studio notes",
  "children": "Objects with intention.\n\nA collection of considered shapes, materials and interactions.\n\nEvery detail has a purpose. Every component is yours to make your own.",
  "footer": "A little room for the details.",
  "label": "Studio notes",
  "closeLabel": "Close panel",
  "side": "right",
  "width": 420,
  "color": "#d4bea6",
  "background": "#26221e"
}
```

## Usage example

```jsx
import SlideDrawer from "./SlideDrawer";

export default function Example() {
  return (
    <SlideDrawer
      trigger="Open studio notes"
      title="Studio notes"
      children="Objects with intention.\n\nA collection of considered shapes, materials and interactions.\n\nEvery detail has a purpose. Every component is yours to make your own."
      footer="A little room for the details."
      label="Studio notes"
      closeLabel="Close panel"
      side="right"
      width={420}
      color="#d4bea6"
      background="#26221e"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| trigger | ReactNode | no | undefined | Optional button content to open the drawer. |
| children | ReactNode | no | undefined | Scrollable panel content. |
| title | ReactNode | no | undefined | Panel heading; string titles also name the dialog. |
| footer | ReactNode | no | undefined | Optional footer content. |
| open | boolean | no | undefined | Controlled open state. |
| defaultOpen | boolean | no | false | Initial uncontrolled open state. |
| onOpenChange | function | no | undefined | Receives requested open and close states. |
| closeLabel | string | no | "Close panel" | Close button label. |
| label | string | no | "Panel" | Accessible dialog name when title is not a string. |
| side | "right" \| "left" | no | "right" | Edge from which the panel enters. |
| width | number | no | 420 | Panel width in pixels, capped by the viewport. |
| color | string | no | "#d4bea6" | Accent and focus colour. |
| background | string | no | "#26221e" | Panel surface colour. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
