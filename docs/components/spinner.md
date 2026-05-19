# Spinner

SVG-спиннер с анимацией вращения. Используется для индикации загрузки — самостоятельно или внутри других компонентов (например, Button в режиме `loading`).

---

## Использование

```tsx
import { Spinner } from 'vibe-ui-kit'

// Базовый
<Spinner />

// Цвет и размер
<Spinner variant="primary" size="lg" />
<Spinner variant="danger" size="sm" />

// В контексте загрузки
{isLoading && <Spinner variant="primary" />}

// Кастомный класс
<Spinner className="text-purple-500" />
```

---

## Пропсы

Принимает все пропсы `<svg>` (`SVGAttributes<SVGSVGElement>`), плюс:

| Проп        | Тип              | По умолчанию | Описание              |
| ----------- | ---------------- | ------------ | --------------------- |
| `variant`   | `SpinnerVariant` | —            | Цвет спиннера         |
| `size`      | `SpinnerSize`    | `'md'`       | Размер                |
| `className` | `string`         | —            | Дополнительные классы |

---

## variant — цвет

| variant     | Цвет                   |
| ----------- | ---------------------- |
| `default`   | `text-default-500`     |
| `primary`   | `text-primary-600`     |
| `secondary` | `text-default-400`     |
| `success`   | `text-success-600`     |
| `warning`   | `text-warning-500`     |
| `danger`    | `text-danger-600`      |
| `info`      | `text-info-500`        |
| `light`     | `text-default-300`     |
| `dark`      | `text-default-800`     |
| `muted`     | `text-default-400`     |

Если `variant` не передан — спиннер наследует `currentColor` родителя.

---

## size

| size | Размер      |
| ---- | ----------- |
| `xs` | 12×12 px    |
| `sm` | 14×14 px    |
| `md` | 16×16 px    |
| `lg` | 20×20 px    |
| `xl` | 24×24 px    |

---

## Экспорты

```ts
import { Spinner } from 'vibe-ui-kit'
import type { SpinnerProps, SpinnerVariant, SpinnerSize } from 'vibe-ui-kit'

// tv()-конфиг для расширения
import { spinner } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- [button.md](button.md) — использует Spinner в режиме `loading`
- `src/components/ui/Spinner/Spinner.tsx` — реализация
