# Infinite Marquee

- **Category:** Navigation
- **Tags:** Navigation, CSS, Animation
- **Page:** https://reactverse.dev/components/infinite-marquee
- **Source paths:** react `/ui-components/primitives/infinite-marquee/InfiniteMarquee.js` · css `/ui-components/primitives/infinite-marquee/InfiniteMarquee.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2026-09-09 · **Updated:** 2026-09-09

> A continuous, reversible loop of your content.

Keep good things moving. A seamless, responsive loop for logos, testimonials, or anything you like. The component uses only React and a local CSS module. All content is supplied by the caller, and motion respects reduced-motion preferences.

## Demo props

```json
{
  "items": [
    "✳ Design",
    "↗ Build",
    "⌘ Create",
    "◇ Explore",
    "✳ Repeat"
  ],
  "duration": 25,
  "gap": 48,
  "reverse": false,
  "pauseOnHover": true,
  "fade": true
}
```

## Usage example

```jsx
import InfiniteMarquee from "./InfiniteMarquee";

export default function Example() {
  return (
    <InfiniteMarquee
      items={["✳ Design","↗ Build","⌘ Create","◇ Explore","✳ Repeat"]}
      duration={25}
      gap={48}
      reverse={false}
      pauseOnHover={true}
      fade={true}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | string[] | no | [] | Content supplied by your application. |
| renderItem | function | no | undefined | Optional (item, index) renderer. Use to supply cards, logos, or links. |
| duration | number | no | 25 | Loop duration |
| gap | number | no | 24 | Item gap |
| reverse | boolean | no | false | Reverse direction |
| pauseOnHover | boolean | no | true | Pause on hover |
| fade | boolean | no | true | Fade edges |
| label | string | no | "Scrolling collection" | Accessible or visible label for this component. |
| className | string | no | "" | Additional CSS class names, merged with base component styles. |
| style | CSSProperties | no | undefined | Inline styles for caller-defined sizing and visual overrides. |
