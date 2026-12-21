# Meteor Effect

A group of beams in the background of a container, sort of like meteors.

- Source page: https://ui.aceternity.com/components/meteors
- Install: `npx shadcn@latest add @aceternity/meteors`
- Registry JSON: `registry/meteors.json` (saved locally, code under `components/meteors/`)
- Demo/usage code: `components/meteors/demo/`

## Props

| Prop name | Type | Description |
| --- | --- | --- |
| className | string | The class name of the child component. |
| number | number | The number of meteors you want in the card |

## Tailwind CSS additions (from page)
```css
@theme inline {
  --animate-meteor-effect: meteor 5s linear infinite;

  @keyframes meteor {
    0% {
      transform: rotate(215deg) translateX(0);
      opacity: 1;
    }
    70% {
      opacity: 1;
    }
    100% {
      transform: rotate(215deg) translateX(-500px);
      opacity: 0;
    }
  }
}
```

