# Label

Подпись для поля формы. Поддерживает обязательность (`required`), состояние `disabled` и пять размеров.

---

## Использование

```tsx
import { Label } from 'vibe-ui-kit'

// Базовое
<Label htmlFor="email">Email</Label>

// Обязательное поле — добавляет * красным
<Label htmlFor="name" required>Имя</Label>

// Отключённое
<Label htmlFor="bio" disabled>Биография</Label>

// Размер
<Label size="sm">Подсказка</Label>
<Label size="lg">Заголовок поля</Label>
```

---

## Пропсы

| Проп        | Тип         | По умолчанию | Описание                          |
| ----------- | ----------- | ------------ | --------------------------------- |
| `size`      | `LabelSize` | `'md'`       | Размер: xs, sm, md, lg, xl        |
| `required`  | `boolean`   | `false`      | Показывает `*` после текста       |
| `disabled`  | `boolean`   | `false`      | Приглушает цвет, cursor-not-allowed |
| `className` | `string`    | —            | Дополнительные CSS-классы         |
| `children`  | `ReactNode` | —            | Текст метки                       |

Принимает все стандартные атрибуты `<label>`, включая `htmlFor`.

---

## size

| size | Текст    |
| ---- | -------- |
| xs   | text-xs  |
| sm   | text-sm  |
| md   | text-md  |
| lg   | text-lg  |
| xl   | text-xl  |

---

## Состояния

### required

Добавляет псевдоэлемент `::after` со звёздочкой `*` цвета `danger-500`. При одновременном `disabled: true` звёздочка приглушается до `default-400`.

### disabled

`text-default-400 cursor-not-allowed`. Также устанавливает `aria-disabled="true"`.

---

## Экспорты

```ts
import { Label, label } from 'vibe-ui-kit'
import type { LabelProps, LabelSize } from 'vibe-ui-kit'
```

`label` — экспортированный `tv()`-конфиг для расширения.

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- `src/components/ui/Label/Label.tsx` — реализация
