# Encrypted Text

A text component that reveals the text gradually, gibberish effect.

- Source page: https://ui.aceternity.com/components/encrypted-text
- Install: `npx shadcn@latest add @aceternity/encrypted-text`
- Registry JSON: `registry/encrypted-text.json` (saved locally, code under `components/encrypted-text/`)
- Demo/usage code: `components/encrypted-text/demo/`

## Props

| Prop | Type | Default | Description | Required |
| --- | --- | --- | --- | --- |
| text | string | - | The text to be encrypted and revealed. | Yes |
| className | string | - | Additional CSS classes to apply to the component. | No |
| revealDelayMs | number | 50 | Time in milliseconds between revealing each subsequent real character. | No |
| charset | string | "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[];:,.<>/?" | Custom character set to use for the gibberish effect. | No |
| flipDelayMs | number | 50 | Time in milliseconds between gibberish flips for unrevealed characters. | No |
| encryptedClassName | string | - | CSS class for styling the encrypted/scrambled characters. | No |
| revealedClassName | string | - | CSS class for styling the revealed characters. | No |

