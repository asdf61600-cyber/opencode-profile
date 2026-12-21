# Flux Toast Stack

- **Category:** Feedback
- **Tags:** Feedback, Toast, Notification, Stack, UI component
- **Page:** https://reactverse.dev/components/flux-toast-stack
- **Source paths:** react `/ui-components/patterns/flux-toast-stack/FluxToastStack.js` · css `/ui-components/patterns/flux-toast-stack/FluxToastStack.module.css`
- **Dependencies:** none (plain React + CSS Modules)
- **Added:** 2025-01-25 · **Updated:** 2026-09-09

> Notifications that expand on hover and dismiss individually.

Flux Toast Stack delivers notifications that slide in, stack with depth, and expand on hover for quick scanning. Dismissals collapse into a faint glow particle, keeping the UI crisp and cinematic. Use it for feedback states, activity feeds, and launch updates that need polish.

## Demo props

```json
{
  "items": [
    {
      "id": "saved",
      "title": "Changes saved",
      "message": "Your project is up to date.",
      "time": "Now",
      "variant": "success"
    },
    {
      "id": "export",
      "title": "Export ready",
      "message": "Your files are ready to download.",
      "time": "2m ago",
      "variant": "info"
    },
    {
      "id": "invite",
      "title": "Invite accepted",
      "message": "Alex joined your workspace.",
      "time": "5m ago",
      "variant": "info"
    }
  ],
  "colors": [
    "#020617",
    "#38bdf8",
    "#a855f7"
  ],
  "intensity": 0.9,
  "tilt": 1,
  "parallax": 1,
  "stackGap": 18,
  "expandedGap": 110,
  "stackDepth": 28,
  "minHeight": 440
}
```

## Usage example

```jsx
import FluxToastStack from "./FluxToastStack";

export default function Example() {
  return (
    <FluxToastStack
      items={[{"id":"saved","title":"Changes saved","message":"Your project is up to date.","time":"Now","variant":"success"},{"id":"export","title":"Export ready","message":"Your files are ready to download.","time":"2m ago","variant":"info"},{"id":"invite","title":"Invite accepted","message":"Alex joined your workspace.","time":"5m ago","variant":"info"}]}
      colors={["#020617","#38bdf8","#a855f7"]}
      intensity={0.9}
      tilt={1}
      parallax={1}
      stackGap={18}
      expandedGap={110}
      stackDepth={28}
      minHeight={440}
    />
  );
}
```

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| items | { id: string; title: string; message: string; time: string; variant?: 'info' \| 'success' \| 'warning' }[] | no | [] | Toast definitions rendered in the stacked list. |
| onDismiss | (id: string) => void | no | undefined | Called with the notification id after its dismiss animation. |
| colors | string[] | no | ["#020617", "#38bdf8", "#a855f7"] | Array of up to three hex colors used for the background and glow accents. |
| intensity | number | no | 0.9 | Overall glow strength for the stack. |
| tilt | number | no | 1 | How much the stack tilts in 3D as you move the pointer. |
| parallax | number | no | 1 | How far the glow shifts with pointer movement. |
| stackGap | number | no | 18 | Base spacing between stacked toasts in pixels. |
| expandedGap | number | no | 110 | Spacing between toasts when the stack is expanded. |
| stackDepth | number | no | 28 | Depth offset applied to each toast in the stack. |
| minHeight | number \| string | no | 420 | Minimum height for the component container. Accepts a number (pixels) or any valid CSS height string. |
| className | string | no | undefined | Additional CSS class names, merged with base component styles. |
