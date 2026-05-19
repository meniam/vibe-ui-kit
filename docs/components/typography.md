# Typography

Компонент для типографики. Рендерит семантически правильный HTML-элемент по умолчанию, который можно переопределить через `as`.

---

## Использование

```tsx
import { Typography } from 'vibe-ui-kit'

// Заголовки
<Typography variant="h1">Заголовок страницы</Typography>
<Typography variant="h2">Раздел</Typography>
<Typography variant="h3">Подраздел</Typography>

// Текст
<Typography variant="p">Основной текст абзаца.</Typography>
<Typography variant="lead">Вводный текст крупнее обычного.</Typography>
<Typography variant="large">Крупный полужирный текст.</Typography>
<Typography variant="small">Мелкий текст с medium-весом.</Typography>
<Typography variant="muted">Приглушённый подпись-текст.</Typography>

// Инлайн-код
<Typography variant="code">npm install vibe-ui-kit</Typography>

// Цитата
<Typography variant="blockquote">
  Дизайн — это не то, как выглядит вещь, а то, как она работает.
</Typography>

// Переопределение тега
<Typography variant="lead" as="span">Инлайн lead</Typography>
<Typography variant="h1" as="h2">SEO h2 с визуалом h1</Typography>
```

---

## Пропсы

| Проп        | Тип                | По умолчанию | Описание                                         |
| ----------- | ------------------ | ------------ | ------------------------------------------------ |
| `variant`   | `TypographyVariant` | `'p'`       | Визуальный стиль текста                          |
| `as`        | `React.ElementType` | —           | Переопределяет тег (по умолчанию — из таблицы ниже) |
| `className` | `string`           | —            | Дополнительные CSS-классы                        |
| `children`  | `ReactNode`        | —            | Содержимое                                       |
| `...props`  | `HTMLAttributes`   | —            | Стандартные HTML-атрибуты                        |

---

## variant

| variant      | Тег по умолчанию | Стиль                                              |
| ------------ | ---------------- | -------------------------------------------------- |
| `h1`         | `h1`             | text-4xl, font-extrabold, tracking-tight           |
| `h2`         | `h2`             | text-3xl, font-semibold, tracking-tight            |
| `h3`         | `h3`             | text-2xl, font-semibold, tracking-tight            |
| `h4`         | `h4`             | text-xl, font-semibold, tracking-tight             |
| `h5`         | `h5`             | text-lg, font-semibold, tracking-tight             |
| `h6`         | `h6`             | text-base, font-semibold, tracking-tight           |
| `p`          | `p`              | text-base, leading-7                               |
| `lead`       | `p`              | text-xl, text-default-600, leading-7               |
| `large`      | `p`              | text-lg, font-semibold                             |
| `small`      | `p`              | text-sm, font-medium, leading-none                 |
| `muted`      | `p`              | text-sm, text-default-500                          |
| `code`       | `code`           | font-mono, text-sm, bg-default-100, px-1.5, py-1  |
| `blockquote` | `blockquote`     | border-l-2 border-default-300, pl-6, italic        |

Все варианты наследуют базовый класс `text-default-900`, кроме `lead` (default-600) и `muted` (default-500).

---

## Экспорты

```ts
import { Typography, typography } from 'vibe-ui-kit'
import type { TypographyProps, TypographyVariant } from 'vibe-ui-kit'
```

`typography` — экспортированный `tv()`-конфиг для расширения.

---

## Смотрите также

- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Typography/Typography.tsx` — реализация
