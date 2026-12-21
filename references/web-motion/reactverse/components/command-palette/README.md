# Command Palette

- **Category:** Overlays
- **Tags:** Overlays, React, Animation
- **Page:** https://reactverse.dev/components/command-palette
- **Source paths:** react `/ui-components/primitives/command-palette/CommandPalette.js` · css `/ui-components/primitives/command-palette/CommandPalette.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> A searchable command menu with grouped actions and keyboard navigation.

A searchable command menu with grouped actions and keyboard navigation. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "items": [
    {
      "id": "new",
      "label": "New canvas",
      "description": "Start with a blank page",
      "icon": "＋",
      "shortcut": "⌘ N",
      "group": "Create"
    },
    {
      "id": "browse",
      "label": "Browse collection",
      "description": "Find your next starting point",
      "icon": "◇",
      "shortcut": "⌘ B",
      "group": "Create"
    },
    {
      "id": "recent",
      "label": "Recent projects",
      "icon": "◷",
      "shortcut": "⌘ R",
      "group": "Navigate"
    },
    {
      "id": "settings",
      "label": "Preferences",
      "icon": "⚙",
      "shortcut": "⌘ ,",
      "group": "Navigate"
    }
  ],
  "inline": true,
  "placeholder": "Where to next?",
  "emptyLabel": "No matching commands",
  "label": "Workspace commands",
  "closeOnSelect": true,
  "accentColor": "#d9c6ef"
}
```

## Usage example

```jsx
import CommandPalette from "./CommandPalette";

export default function Example() {
  return (
    <CommandPalette
      items={[{"id":"new","label":"New canvas","description":"Start with a blank page","icon":"＋","shortcut":"⌘ N","group":"Create"},{"id":"browse","label":"Browse collection","description":"Find your next starting point","icon":"◇","shortcut":"⌘ B","group":"Create"},{"id":"recent","label":"Recent projects","icon":"◷","shortcut":"⌘ R","group":"Navigate"},{"id":"settings","label":"Preferences","icon":"⚙","shortcut":"⌘ ,","group":"Navigate"}]}
      inline={true}
      placeholder="Where to next?"
      emptyLabel="No matching commands"
      label="Workspace commands"
      closeOnSelect={true}
      accentColor="#d9c6ef"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, label, description?, icon?, shortcut?, group?, keywords?, disabled? }. Icons accept React nodes. Shortcut text is a display hint, not a registered global shortcut. |
| open | boolean | no | false | Controlled visibility when rendered as a modal dialog. |
| onOpenChange | function | no | undefined | Called with false when closing the modal is requested. |
| onSelect | function | no | undefined | Called with the chosen item. Disabled items cannot be selected. |
| inline | boolean | no | false | Render an embedded panel instead of a modal dialog. |
| placeholder | string | no | "Search commands…" | Search input placeholder and accessible label. |
| emptyLabel | string | no | "No matching commands" | Message when no commands match. |
| label | string | no | "Command menu" | Accessible command menu label. |
| closeOnSelect | boolean | no | true | Request modal closure after selection. Inline panels remain visible. |
| accentColor | string | no | "#d9c6ef" | Selected command and search focus colour. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
