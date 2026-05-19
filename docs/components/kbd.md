# Kbd

Отображает клавишу клавиатуры в стиле физической кнопки: моноширинный шрифт, рамка, лёгкая тень снизу.

---

## Использование

```tsx
import { Kbd } from 'vibe-ui-kit'

// Базовое
<Kbd>⌘</Kbd>
<Kbd>Enter</Kbd>

// Размер
<Kbd size="xs">K</Kbd>
<Kbd size="lg">Shift</Kbd>

// Комбинация клавиш
<span className="flex items-center gap-1">
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</span>
```

---

## Пропсы

| Проп        | Тип       | По умолчанию | Описание                  |
| ----------- | --------- | ------------ | ------------------------- |
| `size`      | `KbdSize` | `'sm'`       | Размер: xs, sm, md, lg, xl |
| `className` | `string`  | —            | Дополнительные CSS-классы |
| `children`  | `ReactNode` | —          | Содержимое (клавиша)      |

Принимает все стандартные атрибуты `<kbd>`.

---

## size

| size | Высота | Минимальная ширина | Текст    |
| ---- | ------ | ------------------ | -------- |
| xs   | h-4    | min-w-4            | text-xs  |
| sm   | h-5    | min-w-5            | text-sm  |
| md   | h-6    | min-w-6            | text-md  |
| lg   | h-7    | min-w-7            | text-lg  |
| xl   | h-8    | min-w-8            | text-xl  |

---

## Экспорты

```ts
import { Kbd, kbd } from 'vibe-ui-kit'
import type { KbdProps, KbdSize } from 'vibe-ui-kit'
```

`kbd` — экспортированный `tv()`-конфиг для расширения.

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- `src/components/ui/Kbd/Kbd.tsx` — реализация
