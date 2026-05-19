# Separator

Горизонтальный или вертикальный разделитель. Рендерится как `<hr>` (горизонтальный) или `<div>` (вертикальный). Поддерживает `decorative`-режим для управления семантикой.

---

## Использование

```tsx
import { Separator } from 'vibe-ui-kit'

// Горизонтальный (по умолчанию)
<Separator />

// Вертикальный
<div className="flex items-center gap-4 h-6">
  <span>Пункт 1</span>
  <Separator orientation="vertical" />
  <span>Пункт 2</span>
</div>

// Семантический (не декоративный)
<Separator decorative={false} />

// С дополнительными классами
<Separator className="my-4" />
```

---

## Пропсы

| Проп          | Тип                            | По умолчанию   | Описание                                             |
| ------------- | ------------------------------ | -------------- | ---------------------------------------------------- |
| `orientation` | `'horizontal' \| 'vertical'`   | `'horizontal'` | Направление разделителя                              |
| `decorative`  | `boolean`                      | `true`         | `true` → `role="none"`, `false` → `role="separator"`|
| `className`   | `string`                       | —              | Дополнительные CSS-классы                            |

Принимает все стандартные HTML-атрибуты (`HTMLAttributes<HTMLElement>`).

---

## Экспорты

```ts
import { Separator } from 'vibe-ui-kit'
import type { SeparatorProps } from 'vibe-ui-kit'

// tv()-конфиг для расширения
import { separator } from 'vibe-ui-kit'
```

---

## Смотрите также

- `src/components/ui/Separator/Separator.tsx` — реализация
