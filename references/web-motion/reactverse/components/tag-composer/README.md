# Tag Composer

- **Category:** Inputs
- **Tags:** Inputs, React, Animation
- **Page:** https://reactverse.dev/components/tag-composer
- **Source paths:** react `/ui-components/primitives/tag-composer/TagComposer.js` · css `/ui-components/primitives/tag-composer/TagComposer.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> Editable tags collect inside a softly framed input with individual remove controls.

Editable tags collect inside a softly framed input with individual remove controls. Customise the content and appearance through props. Copy the React file and CSS module into your project; no additional packages are required.

## Demo props

```json
{
  "defaultValue": [
    "Typography",
    "Motion"
  ],
  "label": "Project tags",
  "placeholder": "Add a tag",
  "maxTags": 6,
  "color": "#a8bec7",
  "disabled": false
}
```

## Usage example

```jsx
import TagComposer from "./TagComposer";

export default function Example() {
  return (
    <TagComposer
      defaultValue={["Typography","Motion"]}
      label="Project tags"
      placeholder="Add a tag"
      maxTags={6}
      color="#a8bec7"
      disabled={false}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| value | string[] | no | undefined | Controlled list of tags. |
| defaultValue | string[] | no | [] | Initial uncontrolled tags. |
| onValueChange | function | no | undefined | Receives the complete next tag list. |
| label | string | no | "Tags" | Visible input label. |
| placeholder | string | no | "Add a tag" | Placeholder while more tags can be added. |
| removeLabel | function | no | undefined | Receives a tag and returns its remove-button label. |
| maxTags | number | no | 8 | Maximum tag count, with a minimum of one. |
| disabled | boolean | no | false | Disable input and removal. |
| color | string | no | "#a8bec7" | Accent and focus colour. |
| name | string | no | undefined | Optional repeated hidden field name for form submission. |
| className | string | no | "" | Additional classes on the root element. |
| style | CSSProperties | no | undefined | Inline styles for sizing, typography and appearance. |
