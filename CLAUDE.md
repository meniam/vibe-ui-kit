# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run check          # type-check + lint + format:check (run before committing)
npm run build          # compile library → dist/
npm run storybook      # dev server at :6006
npm run lint:fix       # ESLint auto-fix
npm run format         # Prettier write
npm run type-check     # tsc --noEmit only
```

## Documentation

Design system rules are in [`docs/`](docs/):
- [`docs/props.md`](docs/props.md) — variant, mode, size, disabled, icons
- [`docs/colors.md`](docs/colors.md) — color palette and tokens
- [`docs/authoring.md`](docs/authoring.md) — how to create new components
- [`docs/components/button.md`](docs/components/button.md) — Button reference

## Architecture

React UI kit compiled as a library (ESM + CJS) via Vite library mode. Consumers import components and optionally the CSS tokens file.

### Variant system

**No CVA.** Variants use `tailwind-variants` via the shared `tv()` instance from `src/lib/tv.ts`. Every component exports both the component and its `tv()` config (e.g. `Button` + `button`).

**variant = color, mode = style.** This is the core design decision. `variant` selects the semantic color palette (primary, danger, success…); `mode` selects the visual treatment (solid, outline, ghost, link, close, utility). Color × style combinations are expressed as compound variants.

### Component pattern

Every component is split into three files:

```
src/components/ComponentName/
├── ComponentName.variants.ts  # tv() config + exported types (Variant, Mode, Size)
├── ComponentName.tsx          # component only — imports from .variants
├── ComponentName.stories.tsx
└── index.ts                   # re-exports component, tv config, and all types
```

**ComponentName.variants.ts** — all `tv()` logic, no React:

```ts
import { tv, type VariantProps } from '@/lib/tv'

export const component = tv({ base: [...], variants: {...}, compoundVariants: [...], defaultVariants: {...} })

export type ComponentVariant = NonNullable<VariantProps<typeof component>['variant']>
export type ComponentMode    = NonNullable<VariantProps<typeof component>['mode']>
export type ComponentSize    = NonNullable<VariantProps<typeof component>['size']>
```

**ComponentName.tsx** — component only, imports variants as sibling:

```tsx
import * as React from 'react'

import { component, type ComponentMode, type ComponentVariant } from './ComponentName.variants'

import { cn } from '@/lib/utils'
```

**index.ts** — re-export both sources:

```ts
export { ComponentName } from './ComponentName'
export type { ComponentNameProps } from './ComponentName'

export { component } from './ComponentName.variants'
export type { ComponentVariant, ComponentMode, ComponentSize } from './ComponentName.variants'
```

Then add to `src/index.ts`.

All public exports flow through `src/index.ts`.

### CSS tokens

`src/styles/globals.css` defines the design token palette via Tailwind v4 `@theme {}`. Color scales: `default`, `primary`, `success`, `warning`, `danger`, `info` (50–950 each). Tailwind is a **peer dependency** — consumers must install it and can override tokens in their own CSS.

### Icon convention

Icons passed as `startIcon` / `endIcon` props must render with `data-icon="true"` on the wrapper `<span>`. The base class `[&_[data-icon]]:w-4 [&_[data-icon]]:h-4` sizes them automatically. The `utility` mode overrides icon size per `size` variant.

### href prop → polymorphic element

When `href` is provided, Button renders as `<a>`; otherwise as `<button>`. Types are a discriminated union (`ButtonAsButton | ButtonAsLink`).