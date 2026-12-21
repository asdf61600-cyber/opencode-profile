# Moving Border

A border that moves around the container. Perfect for making your buttons stand out.

- Source page: https://ui.aceternity.com/components/moving-border
- Install: `npx shadcn@latest add @aceternity/moving-border`
- Registry JSON: `registry/moving-border.json` (saved locally, code under `components/moving-border/`)
- Demo/usage code: `components/moving-border/demo/`

## Props

| Prop | Type | Description |
| --- | --- | --- |
| borderRadius | string | Optional. Defines the border radius of the button. Default value is "1.75rem". |
| children | React.ReactNode | Required. The content to be displayed inside the button. |
| as | any | Optional. Defines the HTML element or React component that will be used for the button. Default is "button". |
| containerClassName | string | Optional. Additional CSS classes to be applied to the button container. |
| borderClassName | string | Optional. Additional CSS classes to be applied to the button border. |
| duration | number | Optional. Duration for the moving border animation in milliseconds. Default is 2000. |
| className | string | Optional. Additional CSS classes to be applied to the button. |
| [key: string] | any | Optional. Any other props that should be passed to the button. |

