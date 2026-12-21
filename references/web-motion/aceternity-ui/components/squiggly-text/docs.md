# Squiggly Text

A squiggly text effect using SVG turbulence and displacement filters, animated with Motion.

- Source page: https://ui.aceternity.com/components/squiggly-text
- Install: `npx shadcn@latest add @aceternity/squiggly-text`
- Registry JSON: `registry/squiggly-text.json` (saved locally, code under `components/squiggly-text/`)
- Demo/usage code: `components/squiggly-text/demo/`

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | 鈥?/td>The text or nodes to wrap with the squiggly effect. |
| steps | number | 5 | Number of distinct displacement frames to cycle through. Higher means smoother wobble at the cost of more SVG filters in the DOM. |
| stepDuration | number | 80 | Time between filter swaps, in milliseconds. Lower values feel jittery, higher values feel lazy. Full cycle = steps * stepDuration ms. |
| scale | number | [number, number] | [6, 8] | Maximum displacement in pixels. Pass a number for a constant scale, or a tuple to alternate between two values per step. |
| baseFrequency | number | 0.02 | Turbulence base frequency. Lower values give longer, smoother waves; higher values give tighter noise. |
| numOctaves | number | 3 | Number of turbulence octaves. Higher means more detailed noise. |
| as | "span" | "div" | "span" | The wrapper element. Use span to keep it inline inside a heading, div for a block-level wrapper. |
| className | string | 鈥?/td>Optional class names for the wrapper (use this for color, size, font, etc). |
| style | CSSProperties | 鈥?/td>Optional inline styles for the wrapper. The filter property is reserved by the component. |

