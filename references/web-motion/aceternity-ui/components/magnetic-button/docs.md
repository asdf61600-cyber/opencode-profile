# Magnetic Button

A button that subtly drifts toward the cursor as you hover, with a spring-based return when you leave.

- Source page: https://ui.aceternity.com/components/magnetic-button
- Install: `npx shadcn@latest add @aceternity/magnetic-button`
- Registry JSON: `registry/magnetic-button.json` (saved locally, code under `components/magnetic-button/`)
- Demo/usage code: `components/magnetic-button/demo/`

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | React.ReactNode | 鈥?/td>The element to wrap with the magnetic effect. Pass any button or interactive element. |
| strength | number | 0.8 | How strongly the child follows the cursor. 1 matches the cursor 1:1; lower values produce a softer pull. |
| maxDistance | number | 100 | Maximum distance, in pixels, that the child can drift from its resting position regardless of how far the cursor moves. |

