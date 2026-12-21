# Avatar Cluster

- **Category:** Navigation
- **Tags:** Navigation, React, Animation
- **Page:** https://reactverse.dev/components/avatar-cluster
- **Source paths:** react `/ui-components/primitives/avatar-cluster/AvatarCluster.js` · css `/ui-components/primitives/avatar-cluster/AvatarCluster.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-10 · **Updated:** 2026-09-10

> An overlapping group of avatars expands with floating name cards.

An overlapping group of avatars expands with floating name cards. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "items": [
    {
      "id": "al",
      "name": "Alex Lane",
      "description": "Designer",
      "initials": "AL",
      "color": "#aa8d77"
    },
    {
      "id": "mk",
      "name": "Maya Kim",
      "description": "Creative developer",
      "initials": "MK",
      "color": "#82759e"
    },
    {
      "id": "jr",
      "name": "Jules Reed",
      "description": "Art director",
      "initials": "JR",
      "color": "#688882"
    },
    {
      "id": "sw",
      "name": "Sam West",
      "description": "Motion designer",
      "initials": "SW",
      "color": "#b8787d"
    }
  ],
  "size": 66,
  "overlap": 18,
  "borderColor": "#18151c",
  "accentColor": "#d5bee8"
}
```

## Usage example

```jsx
import AvatarCluster from "./AvatarCluster";

export default function Example() {
  return (
    <AvatarCluster
      items={[{"id":"al","name":"Alex Lane","description":"Designer","initials":"AL","color":"#aa8d77"},{"id":"mk","name":"Maya Kim","description":"Creative developer","initials":"MK","color":"#82759e"},{"id":"jr","name":"Jules Reed","description":"Art director","initials":"JR","color":"#688882"},{"id":"sw","name":"Sam West","description":"Motion designer","initials":"SW","color":"#b8787d"}]}
      size={66}
      overlap={18}
      borderColor="#18151c"
      accentColor="#d5bee8"
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, name, description?, image?, initials?, color? }. Without an image, initials are derived from the name. |
| onSelect | function | no | undefined | Called with (item, index) when an avatar is activated. |
| activeIndex | number \| null | no | undefined | Optional controlled open name-card index. Null hides all name cards. |
| onActiveChange | function | no | undefined | Called with the hovered or focused index, or null on leaving. |
| size | number | no | 58 | Avatar diameter in pixels. |
| overlap | number | no | 16 | Overlap between neighboring avatars in pixels, capped to 65% of size. |
| borderColor | string | no | "#18151c" | Avatar border colour; match it to your container background. |
| accentColor | string | no | "#d5bee8" | Keyboard focus-ring colour. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
