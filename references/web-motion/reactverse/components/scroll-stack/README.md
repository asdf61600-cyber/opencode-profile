# Scroll Stack

- **Category:** Cards
- **Tags:** Cards, React, Animation
- **Page:** https://reactverse.dev/components/scroll-stack
- **Source paths:** react `/ui-components/primitives/scroll-stack/ScrollStack.js` · css `/ui-components/primitives/scroll-stack/ScrollStack.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> Cards collect into a layered stack as you scroll.

Cards collect into a layered stack as you scroll. Configure the appearance through props and supply your own content. Motion respects reduced-motion preferences.

## Demo props

```json
{
  "items": [
    {
      "id": "form",
      "title": "01 - Form",
      "description": "Start with a shape.",
      "background": "radial-gradient(ellipse at 100% 0%, #f4c4a8, transparent 60%), #d3bcaa",
      "color": "#392c2a"
    },
    {
      "id": "colour",
      "title": "02 - Colour",
      "description": "Find a different combination.",
      "background": "radial-gradient(ellipse at 0% 100%, #d4bcdf, transparent 65%), #8d7b9d",
      "color": "#241b2e"
    },
    {
      "id": "motion",
      "title": "03 - Motion",
      "description": "Bring the details to life.",
      "background": "radial-gradient(ellipse at 100% 0%, #9bacaa, transparent 65%), #3f5b60",
      "color": "#f0f4e8"
    }
  ],
  "height": 460,
  "cardHeight": 280,
  "gap": 70,
  "stackOffset": 12,
  "scaleStep": 0.06
}
```

## Usage example

```jsx
import ScrollStack from "./ScrollStack";

export default function Example() {
  return (
    <ScrollStack
      items={[{"id":"form","title":"01 - Form","description":"Start with a shape.","background":"radial-gradient(ellipse at 100% 0%, #f4c4a8, transparent 60%), #d3bcaa","color":"#392c2a"},{"id":"colour","title":"02 - Colour","description":"Find a different combination.","background":"radial-gradient(ellipse at 0% 100%, #d4bcdf, transparent 65%), #8d7b9d","color":"#241b2e"},{"id":"motion","title":"03 - Motion","description":"Bring the details to life.","background":"radial-gradient(ellipse at 100% 0%, #9bacaa, transparent 65%), #3f5b60","color":"#f0f4e8"}]}
      height={460}
      cardHeight={280}
      gap={70}
      stackOffset={12}
      scaleStep={0.06}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | object[] | no | [] | Array of { id, content?, title?, description?, image?, background?, color? }. content accepts a React node. Empty arrays render nothing. |
| height | number \| string | no | 460 | Height of the independently scrollable viewport, in pixels or a CSS length. |
| cardHeight | number | no | 280 | Height of each card in pixels. |
| gap | number | no | 70 | Vertical travel between cards in pixels. |
| stackOffset | number | no | 12 | Sticky offset between each layer, in pixels. |
| scaleStep | number | no | 0.06 | Scale reduction per card passed, with a minimum scale of 0.75. |
| onActiveChange | function | no | undefined | Called with the nearest card index as the viewport scrolls. |
| label | string | no | "Scrollable card stack" | Accessible label for the keyboard-focusable scroll region. |
| className | string | no | "" | Additional CSS classes, merged with the component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
