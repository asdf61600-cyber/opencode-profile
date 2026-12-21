# Search Capsule

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/search-capsule
- **Source paths:** react `/ui-components/primitives/search-capsule/SearchCapsule.js` · css `/ui-components/primitives/search-capsule/SearchCapsule.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A recessed search field expands into a polished capsule as you type.

A recessed search field expands into a polished capsule as you type. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "placeholder": "Find something good",
  "label": "Search the collection",
  "clearLabel": "Clear search",
  "submitLabel": "Submit search",
  "defaultValue": "",
  "color": "#b5bfcd",
  "disabled": false,
  "name": "q"
}
```

## Usage example

```jsx
import SearchCapsule from "./SearchCapsule";

export default function Example() {
  return (
    <SearchCapsule
      placeholder="Find something good"
      label="Search the collection"
      clearLabel="Clear search"
      submitLabel="Submit search"
      defaultValue=""
      color="#b5bfcd"
      disabled={false}
      name="q"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | string | no | undefined | Controlled search query. |
| defaultValue | string | no | "" | Initial uncontrolled query. |
| onValueChange | function | no | undefined | Receives the query as it changes. |
| onSearch | function | no | undefined | Receives the current query on submit. |
| placeholder | string | no | "Search" | Input placeholder. |
| label | string | no | "Search" | Accessible form and input label. |
| clearLabel | string | no | "Clear search" | Clear button label. |
| submitLabel | string | no | "Submit search" | Submit button label. |
| color | string | no | "#b5bfcd" | Focus border and icon colour. |
| disabled | boolean | no | false | Disable input and buttons. |
| name | string | no | "q" | Native input field name. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
