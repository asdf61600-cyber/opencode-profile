# Holo Code Card

- **Category:** Cards
- **Tags:** Cards, Code, Snippet, Interactive, WebGL
- **Page:** https://reactverse.dev/components/holo-code-card
- **Source paths:** react `/ui-components/patterns/holo-code-card/HoloCodeCard.js` · css `/ui-components/patterns/holo-code-card/HoloCodeCard.module.css`
- **Dependencies:** @react-three/fiber, three, lucide-react, prism-react-renderer
- **Added:** 2025-02-18 · **Updated:** 2026-09-09

> A code block with an interactive holographic surface.

Holo Code Card wraps a syntax-highlighted snippet in a glassy, holographic card that tilts with the cursor. The background foil shifts subtly under the code, while the header keeps metadata and copy actions within easy reach. Use it for docs, product highlights, or developer-focused landing pages.

## Demo props

```json
{
  "title": "HoloCodeCard",
  "subtitle": "WebGL holographic foil + crisp code rendering.",
  "language": "tsx",
  "highlightLine": 8,
  "code": "export function cn(...classes: (string | undefined)[]) {\n  return classes.filter(Boolean).join(\" \");\n}\n\nexport default function Button({\n  label = \"Explore\",\n  onClick,\n}: {\n  label?: string;\n  onClick?: () => void;\n}) {\n  return (\n    <button className=\"btn\" onClick={onClick}>\n      {label}\n    </button>\n  );\n}",
  "colors": [
    "#0a0b14",
    "#6ad4ff",
    "#f0b8ff"
  ],
  "intensity": 1,
  "tilt": 1,
  "parallax": 1,
  "minHeight": 420
}
```

## Usage example

```jsx
import HoloCodeCard from "./HoloCodeCard";

export default function Example() {
  return (
    <HoloCodeCard
      title="HoloCodeCard"
      subtitle="WebGL holographic foil + crisp code rendering."
      language="tsx"
      highlightLine={8}
      code="export function cn(...classes: (string | undefined)[]) {\n  return classes.filter(Boolean).join(\" \");\n}\n\nexport default function Button({\n  label = \"Explore\",\n  onClick,\n}: {\n  label?: string;\n  onClick?: () => void;\n}) {\n  return (\n    <button className=\"btn\" onClick={onClick}>\n      {label}\n    </button>\n  );\n}"
      colors={["#0a0b14","#6ad4ff","#f0b8ff"]}
      intensity={1}
      tilt={1}
      parallax={1}
      minHeight={420}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| title | string | no | "" | Short title shown in the card header. |
| badgeLabel | string | no | "" | Badge Label. |
| subtitle | string | no | "" | Supporting line beneath the title in the header. |
| language | string | no | "tsx" | Language identifier used for syntax highlighting. |
| code | string | no | "" | Code snippet rendered in the highlighted block. |
| highlightLine | number | no | 8 | Line number to emphasize in the snippet. |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
| colors | string[] | no | ["#0a0b14", "#6ad4ff", "#f0b8ff"] | Array of up to three colors used for the backdrop gradients and foil tint. |
| intensity | number | no | 1 | Overall brightness of the holographic foil effect. |
| tilt | number | no | 1 | How much the card tilts as you move the pointer. |
| parallax | number | no | 1 | How much the foil shifts with pointer movement. |
| minHeight | number \| string | no | 420 | Minimum height for the component container. Accepts a number (pixels) or any valid CSS height string. |
