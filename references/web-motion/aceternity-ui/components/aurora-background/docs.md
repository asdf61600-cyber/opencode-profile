# Aurora Background

A subtle Aurora or Southern Lights background for your website.

- Source page: https://ui.aceternity.com/components/aurora-background
- Install: `npx shadcn@latest add @aceternity/aurora-background`
- Registry JSON: `registry/aurora-background.json` (saved locally, code under `components/aurora-background/`)
- Demo/usage code: `components/aurora-background/demo/`

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | N/A | The content to be displayed within the AuroraBackground component. |
| className | string | N/A | Additional CSS classes to apply to the component for styling. |
| showRadialGradient | boolean | true | Determines whether a radial gradient effect is applied to the background. |
| ...props | object | N/A | Any other props that should be passed to the div element of the component. |

## Tailwind CSS additions (from page)
```css
@theme inline {
  --animate-aurora: aurora 60s linear infinite;
  @keyframes aurora {
    from {
      background-position:
        50% 50%,
        50% 50%;
    }
    to {
      background-position:
        350% 50%,
        350% 50%;
    }
  }
}
```

