# 3D Card Effect

A card perspective effect, hover over the card to elevate card elements.

- Source page: https://ui.aceternity.com/components/3d-card-effect
- Install: `npx shadcn@latest add @aceternity/3d-card`
- Registry JSON: `registry/3d-card.json` (saved locally, code under `components/3d-card/`)
- Demo/usage code: `components/3d-card/demo/`

## Props

| Prop | Type | Description |
| --- | --- | --- |
| children | React.ReactNode | The child elements to be rendered within the container. |
| className | string | The CSS class to be applied to the container. |
| containerClassName | string | The CSS class to be applied to the outer container. |

| Prop | Type | Description |
| --- | --- | --- |
| children | React.ReactNode | The child elements to be rendered within the body. |
| className | string | The CSS class to be applied to the body. |

| Prop | Type | Description |
| --- | --- | --- |
| as | React.ElementType | The HTML tag to be used for the item. Defaults to "div". |
| children | React.ReactNode | The child elements to be rendered within the item. |
| className | string | The CSS class to be applied to the item. |
| translateX | number or string | The X translation of the item. |
| translateY | number or string | The Y translation of the item. |
| translateZ | number or string | The Z translation of the item. |
| rotateX | number or string | The X rotation of the item. |
| rotateY | number or string | The Y rotation of the item. |
| rotateZ | number or string | The Z rotation of the item. |

