# Skeleton

Плейсхолдер загрузки. Анимированный блок, визуально обозначающий место будущего контента. Рендерится как `<div>` с `aria-hidden="true"`.

---

## Использование

```tsx
import { Skeleton } from 'vibe-ui-kit'

// Строка текста
<Skeleton className="h-4 w-48" />

// Аватар
<Skeleton className="h-10 w-10 rounded-full" />

// Карточка
<div className="flex gap-3">
  <Skeleton className="h-10 w-10 rounded-full" />
  <div className="flex flex-col gap-2">
    <Skeleton className="h-4 w-32" />
    <Skeleton className="h-3 w-24" />
  </div>
</div>

// Таблица
{Array.from({ length: 5 }).map((_, i) => (
  <Skeleton key={i} className="h-10 w-full" />
))}
```

---

## Пропсы

| Проп        | Тип      | По умолчанию | Описание                                                         |
| ----------- | -------- | ------------ | ---------------------------------------------------------------- |
| `className` | `string` | —            | Размеры и форма задаются здесь — `h-*`, `w-*`, `rounded-*`      |

Принимает все стандартные `HTMLAttributes<HTMLDivElement>`.

Компонент не имеет собственных вариантов — форма и размер задаются через `className`.

---

## Экспорты

```ts
import { Skeleton } from 'vibe-ui-kit'
import type { SkeletonProps } from 'vibe-ui-kit'

// tv()-конфиг для расширения
import { skeleton } from 'vibe-ui-kit'
```

---

## Смотрите также

- `src/components/ui/Skeleton/Skeleton.tsx` — реализация
