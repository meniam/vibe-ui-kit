# Создание компонентов

## Структура папки

```
ComponentName/
├── ComponentName.variants.ts   # tv() конфиг + типы
├── ComponentName.tsx           # Компонент
├── ComponentName.stories.tsx   # Storybook
└── index.ts                    # Ре-экспорты
```

## ComponentName.variants.ts

```ts
import { tv, type VariantProps } from '@/lib/tv'

export const component = tv({
  base: ['base classes'],
  variants: {
    variant: { default: '', primary: '' },
    size: {
      xs: 'h-8 px-2 text-xs',
      sm: 'h-9 px-2.5 text-sm',
      md: 'h-10 px-3 text-md',
      lg: 'h-11 px-3 text-lg',
      xl: 'h-12 px-4 text-xl',
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
})

export type ComponentVariant = NonNullable<VariantProps<typeof component>['variant']>
export type ComponentSize = NonNullable<VariantProps<typeof component>['size']>
```

## ComponentName.tsx

```tsx
/**
 * ComponentName — описание.
 *
 * variant: default | primary (Default: default)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * @example
 *   <ComponentName variant="primary" size="md">Text</ComponentName>
 */
import { component, type ComponentSize, type ComponentVariant } from './ComponentName.variants'
import { cn } from '@/lib/utils'

export interface ComponentNameProps {
  variant?: ComponentVariant
  size?: ComponentSize
  className?: string
  children?: React.ReactNode
}

export function ComponentName({ variant, size, className, children }: ComponentNameProps) {
  return <div className={cn(component({ variant, size }), className)}>{children}</div>
}

ComponentName.displayName = 'ComponentName'
```

## index.ts

```ts
export { ComponentName } from './ComponentName'
export type { ComponentNameProps } from './ComponentName'

export { component } from './ComponentName.variants'
export type { ComponentVariant, ComponentSize } from './ComponentName.variants'
```

## src/index.ts

```ts
export { ComponentName, component } from './components/ui/ComponentName'
export type { ComponentNameProps, ComponentVariant, ComponentSize } from './components/ui/ComponentName'
```

## Документация

Создать `docs/components/component-name.md`:

```md
# ComponentName

Описание.

## Использование

\`\`\`tsx
<ComponentName>Example</ComponentName>
\`\`\`

## Props

| Prop | Тип | Default | Описание |
|------|-----|---------|----------|
| variant | ComponentVariant | 'default' | Цвет |
| size | ComponentSize | 'md' | Размер |
```
