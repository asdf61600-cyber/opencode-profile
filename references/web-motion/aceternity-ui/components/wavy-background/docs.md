# Wavy Background

A cool background effect with waves that move.

- Source page: https://ui.aceternity.com/components/wavy-background
- Install: `npx shadcn@latest add @aceternity/wavy-background`
- Registry JSON: `registry/wavy-background.json` (saved locally, code under `components/wavy-background/`)
- Demo/usage code: `components/wavy-background/demo/`

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | any | - | The content to be displayed on top of the wavy background. |
| className | string | - | The CSS class to apply to the content container. |
| containerClassName | string | - | The CSS class to apply to the main container. |
| colors | string[] | ["#38bdf8", "#818cf8", "#c084fc", "#e879f9", "#22d3ee"] | The colors of the waves. |
| waveWidth | number | 50 | The width of the waves. |
| backgroundFill | string | "black" | The background color. |
| blur | number | 10 | The blur effect applied to the waves. |
| speed | "slow" | "fast" | "fast" | The speed of the wave animation. |
| waveOpacity | number | 0.5 | The opacity of the waves. |
| [key: string] | any | - | Any other props not listed above. |

