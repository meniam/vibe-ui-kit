# NativeSelect

Нативный `<select>` с кастомным шевроном. Полностью управляемый браузером — нет зависимости от Radix. Поддерживает варианты цвета рамки и пять размеров.

---

## Использование

```tsx
import { NativeSelect } from 'vibe-ui-kit'

// Базовое
<NativeSelect>
  <option value="ru">Русский</option>
  <option value="en">English</option>
</NativeSelect>

// С placeholder (disabled + selected option)
<NativeSelect defaultValue="">
  <option value="" disabled>Выберите страну</option>
  <option value="ru">Россия</option>
  <option value="us">США</option>
</NativeSelect>

// Variant — цвет рамки (например, валидация)
<NativeSelect variant="danger">...</NativeSelect>
<NativeSelect variant="success">...</NativeSelect>

// Размер
<NativeSelect size="sm">...</NativeSelect>
<NativeSelect size="lg">...</NativeSelect>

// Отключённое
<NativeSelect disabled>...</NativeSelect>

// Кастомный className обёртки
<NativeSelect wrapperClassName="w-48">...</NativeSelect>
```

---

## Пропсы

| Проп               | Тип                    | По умолчанию | Описание                                    |
| ------------------ | ---------------------- | ------------ | ------------------------------------------- |
| `variant`          | `NativeSelectVariant`  | `'default'`  | Цвет рамки и ring: default, muted, info, success, warning, danger |
| `size`             | `NativeSelectSize`     | `'md'`       | Размер: xs, sm, md, lg, xl                  |
| `wrapperClassName` | `string`               | —            | CSS-классы для обёртки `<div>`              |
| `className`        | `string`               | —            | CSS-классы для `<select>`                   |
| `disabled`         | `boolean`              | —            | Нативный disabled                           |
| `children`         | `ReactNode`            | —            | Элементы `<option>` / `<optgroup>`          |

Принимает все стандартные атрибуты `<select>` (кроме `size` — переопределён).

---

## variant — цвет рамки

| variant   | Использование                            |
| --------- | ---------------------------------------- |
| `default` | Стандартное поле                         |
| `muted`   | Приглушённый фон (`bg-default-50`)       |
| `info`    | Информационное состояние                 |
| `success` | Успешная валидация                       |
| `warning` | Предупреждение                           |
| `danger`  | Ошибка валидации                         |

---

## size

| size | Высота | Padding X | Текст    |
| ---- | ------ | --------- | -------- |
| xs   | h-8    | px-2      | text-xs  |
| sm   | h-9    | px-2.5    | text-sm  |
| md   | h-10   | px-3      | text-md  |
| lg   | h-11   | px-3      | text-lg  |
| xl   | h-12   | px-4      | text-xl  |

Высота совпадает с Button и Input — для выравнивания в формах.

---

## Экспорты

```ts
import { NativeSelect } from 'vibe-ui-kit'
import type { NativeSelectProps, NativeSelectVariant, NativeSelectSize } from 'vibe-ui-kit'

// tv()-конфиги для расширения
import { nativeSelect, nativeSelectWrapper, nativeSelectIcon } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/NativeSelect/NativeSelect.tsx` — реализация
