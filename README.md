# vibe-ui-kit

React UI kit built on [Radix UI](https://radix-ui.com) primitives with [tailwind-variants](https://www.tailwind-variants.org) and Tailwind CSS v4.

## Features

- **57 components** — from Button to DataTable, all with full variant/mode/size systems
- **variant × mode** design — `variant` = color palette, `mode` = visual style
- **Tailwind v4** — design tokens via `@theme {}`, consumers can override in their CSS
- **ESM + CJS** — compiled via Vite library mode, full TypeScript types
- **Storybook** — rich docs with props tables, use-case stories, live controls

## Installation

```bash
npm install vibe-ui-kit
```

Peer dependencies (install separately):

```bash
npm install react react-dom tailwindcss
```

## Setup

Import the CSS tokens in your global stylesheet:

```css
@import "vibe-ui-kit/styles";
```

Or in your entry file:

```ts
import 'vibe-ui-kit/styles'
```

## Usage

```tsx
import { Button } from 'vibe-ui-kit'

export function App() {
  return (
    <Button variant="primary" mode="solid" size="md">
      Save
    </Button>
  )
}
```

## Variant system

`variant` selects the **color palette**, `mode` selects the **visual treatment**.

| mode | description |
|------|-------------|
| `solid` | filled background — primary CTA |
| `outline` | border, no fill — secondary actions |
| `ghost` | transparent until hover |
| `link` | text + underline on hover |
| `close` | round dismiss button |
| `utility` | square icon button |

Available variants: `default` `primary` `secondary` `success` `warning` `danger` `info` `light` `dark` `muted`

## Components

Accordion · Alert · AlertDialog · AspectRatio · Avatar · Badge · Breadcrumb · Button · ButtonGroup · Calendar · Card · Carousel · Chart · Checkbox · Collapsible · Combobox · Command · ContextMenu · DataTable · DatePicker · Dialog · Direction · Drawer · DropdownMenu · Empty · Field · HoverCard · Input · InputGroup · InputOTP · Item · Kbd · Label · Menubar · NativeSelect · NavigationMenu · Pagination · Popover · Progress · RadioGroup · Resizable · ScrollArea · Select · Separator · Sheet · Sidebar · Skeleton · Slider · Sonner · Spinner · Switch · Table · Tabs · Textarea · Toast · Toggle · ToggleGroup · Tooltip · Typography

## Development

```bash
npm run storybook      # dev server at :6006
npm run build          # compile → dist/
npm run check          # type-check + lint + format
npm run lint:fix       # ESLint auto-fix
npm run format         # Prettier write
```

## License

MIT © Eugene Myazin
