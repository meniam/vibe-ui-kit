# Field

Обёртка для элементов формы: объединяет `Label`, поле ввода и вспомогательный текст (или ошибку) в единый вертикальный блок.

---

## Использование

```tsx
import { Field, Input } from 'vibe-ui-kit'

// Базовое
<Field label="Email" htmlFor="email">
  <Input id="email" type="email" placeholder="user@example.com" />
</Field>

// Обязательное поле
<Field label="Имя" htmlFor="name" required>
  <Input id="name" />
</Field>

// С вспомогательным текстом
<Field label="Пароль" htmlFor="password" helperText="Минимум 8 символов">
  <Input id="password" type="password" />
</Field>

// С ошибкой (заменяет helperText)
<Field label="Email" htmlFor="email" error="Некорректный адрес">
  <Input id="email" variant="danger" />
</Field>

// Отключённое поле
<Field label="Логин" disabled>
  <Input disabled />
</Field>
```

---

## Пропсы

| Проп         | Тип           | По умолчанию | Описание                                               |
| ------------ | ------------- | ------------ | ------------------------------------------------------ |
| `label`      | `ReactNode`   | —            | Текст метки над полем                                  |
| `htmlFor`    | `string`      | —            | Связывает `<label>` с полем через `id`                 |
| `required`   | `boolean`     | `false`      | Добавляет маркер обязательности в `Label`              |
| `disabled`   | `boolean`     | `false`      | Передаёт `disabled` в `Label`                          |
| `error`      | `ReactNode`   | —            | Текст ошибки (отображается вместо `helperText`)        |
| `helperText` | `ReactNode`   | —            | Вспомогательный текст под полем                        |
| `size`       | `LabelSize`   | —            | Размер метки (прокидывается в `Label`)                 |
| `className`  | `string`      | —            | Дополнительные CSS-классы корневого `<div>`            |
| `children`   | `ReactNode`   | —            | Элемент ввода (Input, Select и т.д.)                   |

---

## Поведение

- `error` имеет приоритет над `helperText` — если передано `error`, `helperText` не отображается.
- Вспомогательный текст/ошибка выводится тегом `<p>` с `text-xs`. При ошибке цвет — `text-danger-600`, иначе — `text-default-500`.
- Корневой контейнер: `flex flex-col gap-1.5`.

---

## Экспорты

```ts
import { Field } from 'vibe-ui-kit'
import type { FieldProps } from 'vibe-ui-kit'

// tv()-конфиги (для расширения)
import { fieldRoot, fieldHelper } from 'vibe-ui-kit'
```

---

## Смотрите также

- [input.md](input.md) — поле ввода
- [input-group.md](input-group.md) — составные поля с аддонами
- [../props.md](../props.md) — variant, size, disabled
