# Direction

Обёртка `<div>` с атрибутом `dir` для управления направлением текста (LTR/RTL).

---

## Использование

```tsx
import { Direction } from 'vibe-ui-kit'

// По умолчанию — ltr
<Direction>
  <p>Left-to-right content</p>
</Direction>

// RTL-режим
<Direction dir="rtl">
  <p>محتوای راست به چپ</p>
</Direction>
```

---

## Пропсы

| Проп        | Тип                  | По умолчанию | Описание                              |
| ----------- | -------------------- | ------------ | ------------------------------------- |
| `dir`       | `'ltr' \| 'rtl'`    | `'ltr'`      | Направление текста                    |
| `className` | `string`             | —            | Дополнительные CSS-классы             |
| `children`  | `ReactNode`          | —            | Содержимое                            |
| `...props`  | `HTMLAttributes<HTMLDivElement>` | — | Стандартные атрибуты `<div>`     |

---

## Экспорты

```ts
import { Direction, directionRoot } from 'vibe-ui-kit'
import type { DirectionProps } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — общие соглашения пропсов
- `src/components/ui/Direction/Direction.tsx` — реализация
