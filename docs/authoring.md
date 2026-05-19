# Создание новых компонентов

---

## Структура файлов

```
src/components/ComponentName/
├── ComponentName.variants.ts  # tv() конфиг + типы Variant/Mode/Size
├── ComponentName.tsx          # только компонент
├── ComponentName.stories.tsx
└── index.ts                   # re-export всего
```

Добавить экспорт в `src/index.ts`.

---

## Шаблон: ComponentName.variants.ts

```ts
import { tv, type VariantProps } from '@/lib/tv'

export const component = tv({
  base: [
    // общие стили — layout, typography, transitions, focus, disabled
  ],
  variants: {
    variant: {
      default: '',
      primary: '',
      // ... все 10 вариантов (даже если пустые — нужны для типов)
    },
    mode: {
      solid: '',
      outline: '',
      // только те режимы, которые поддерживает компонент
    },
    size: {
      xs: '',  // text-xs
      sm: '',  // text-sm
      md: '',  // text-md
      lg: '',  // text-lg
      xl: '',  // text-xl
    },
  },
  compoundVariants: [
    // mode + variant комбинации
  ],
  defaultVariants: {
    variant: 'default',
    mode: 'solid',
    size: 'md',
  },
})

export type ComponentVariant = NonNullable<VariantProps<typeof component>['variant']>
export type ComponentMode = NonNullable<VariantProps<typeof component>['mode']>
export type ComponentSize = NonNullable<VariantProps<typeof component>['size']>
```

## Шаблон: ComponentName.tsx

```tsx
import * as React from 'react'

import { component, type ComponentMode, type ComponentVariant } from './ComponentName.variants'

import { cn } from '@/lib/utils'

export interface ComponentNameProps extends React.HTMLAttributes<HTMLElement> {
  variant?: ComponentVariant
  mode?: ComponentMode
  size?: ComponentSize
  className?: string
}

function ComponentName({ variant, mode, size, className, ...props }: ComponentNameProps) {
  return (
    <div className={cn(component({ variant, mode, size }), className)} {...props} />
  )
}

ComponentName.displayName = 'ComponentName'

export { ComponentName }
```

## Шаблон: index.ts

```ts
export { ComponentName } from './ComponentName'
export type { ComponentNameProps } from './ComponentName'

export { component } from './ComponentName.variants'
export type { ComponentVariant, ComponentMode, ComponentSize } from './ComponentName.variants'
```

---

## Правила size

Если компонент поддерживает `size` — обязательно все 5 значений: `xs`, `sm`, `md`, `lg`, `xl`.

Text-size должен строго соответствовать размеру:

| size | text |
|------|------|
| xs   | `text-xs` |
| sm   | `text-sm` |
| md   | `text-md` |
| lg   | `text-lg` |
| xl   | `text-xl` |

`size` prop в компоненте использует тип `ComponentSize` (из `.variants.ts`), не inline строки.

---

## Правила variant + mode

**variant = цвет, mode = стиль.** Никогда не смешивать.

Compound variants описывают все комбинации mode × variant:

```ts
compoundVariants: [
  { mode: 'solid', variant: 'primary', class: 'bg-primary-600 text-white border-primary-600 ...' },
  { mode: 'outline', variant: 'primary', class: 'bg-transparent border-primary-600 text-primary-600 ...' },
  // ...
]
```

---

## Цвета

Всегда использовать `default-*` (slate), никогда `gray-*`. Подробнее: [colors.md](colors.md).

Паттерн border/focus: `border-{variant}-300` → `focus:border-{variant}-500` → `focus:ring-{variant}-500`.

---

## base стили

Типичные общие стили:

```ts
base: [
  'inline-flex items-center justify-center font-normal rounded-md border',
  'transition-[background-color_200ms,border-color_400ms]',
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
  'disabled:opacity-50 disabled:cursor-not-allowed',
  // иконки (если поддерживаются):
  '[&_[data-icon]]:w-4 [&_[data-icon]]:h-4 [&_[data-icon]]:shrink-0 [&_[data-icon]]:pointer-events-none [&_[data-icon]]:text-current',
],
```

---

## Иконки (startIcon / endIcon)

Иконка передаётся как `ReactNode`. Компонент оборачивает в `<span data-icon="true">` — CSS `[&_[data-icon]]` размеры задаёт автоматически. При `loading={true}` startIcon заменяется на спиннер.

---

## href → полиморфный элемент

Если компонент поддерживает `href` — использовать discriminated union:

```ts
type AsButton = BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type AsLink   = BaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
type Props = AsButton | AsLink
```

---

## Экспорты

Из `index.ts` экспортировать: компонент, `tv()`-конфиг (для расширения), типы:

```ts
export { ComponentName, component } from './ComponentName'
export type { ComponentNameProps } from './ComponentName'
```

Добавить в `src/index.ts`.

---

## Storybook

Обязательные stories:
- `Default` — с controls для всех пропсов
- `AllVariants` — сетка всех variant
- `AllModes` — все mode
- `AllSizes` — все size
- Специфичные для компонента (Loading, Disabled, WithIcons и т.д.)

---

## Checklist

- [ ] Все 10 вариантов определены в `variants.variant` (даже если класс пустой)
- [ ] Compound variants для каждой используемой комбинации mode × variant
- [ ] `defaultVariants` указаны
- [ ] `displayName` задан
- [ ] Только `default-*` (slate), без `gray-*`
- [ ] Экспорт добавлен в `src/index.ts`
- [ ] `npm run check` проходит без ошибок
- [ ] Если есть `size` — все 5 значений (xs/sm/md/lg/xl) присутствуют
- [ ] Text-size соответствует размеру: xs→text-xs, sm→text-sm, md→text-md, lg→text-lg, xl→text-xl
- [ ] `size` prop использует тип `ComponentSize`, не inline строки

---

## Смотрите также

- [props.md](props.md) — стандартные пропсы
- [colors.md](colors.md) — цветовая палитра
- `src/components/Button/` — эталонный компонент
