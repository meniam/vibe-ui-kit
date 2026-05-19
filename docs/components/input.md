# Input

Текстовое поле ввода с поддержкой вариантов цвета (`variant`), размеров, иконок, режима `inline`, floating-label (`material`) и состояний `disabled`/`readOnly`.

---

## Использование

```tsx
import { Input } from 'vibe-ui-kit'

// Базовое
<Input placeholder="Введите текст" />

// Варианты состояния
<Input variant="danger" placeholder="Ошибка валидации" />
<Input variant="success" placeholder="Успешно" />

// С иконками
<Input startIcon={<SearchIcon />} placeholder="Поиск" />
<Input endIcon={<EyeIcon />} type="password" placeholder="Пароль" />

// Состояния
<Input disabled placeholder="Недоступно" />
<Input readOnly value="Только чтение" />

// Inline — ширина по содержимому
<Input mode="inline" placeholder="Кол-во" />

// Material floating label
<Input material placeholder="Email" name="email" />
<Input material startIcon={<UserIcon />} placeholder="Имя" name="name" />
```

---

## Пропсы

| Проп          | Тип             | По умолчанию | Описание                                              |
| ------------- | --------------- | ------------ | ----------------------------------------------------- |
| `variant`     | `InputVariant`  | `'default'`  | Цвет рамки и фокус-кольца                             |
| `size`        | `InputSize`     | `'md'`       | Размер поля: xs, sm, md, lg, xl                       |
| `mode`        | `InputMode`     | `'default'`  | `default` — полная ширина, `inline` — авто-ширина     |
| `disabled`    | `boolean`       | `false`      | Отключает поле, добавляет `aria-disabled`             |
| `readOnly`    | `boolean`       | `false`      | Только чтение, добавляет `aria-readonly`              |
| `startIcon`   | `ReactNode`     | —            | Иконка слева                                          |
| `endIcon`     | `ReactNode`     | —            | Иконка справа                                         |
| `material`    | `boolean`       | `false`      | Floating label — метка анимируется из `placeholder`   |
| `ref`         | `Ref<HTMLInputElement>` | — | Прямая ссылка на input-элемент                      |
| `className`   | `string`        | —            | Дополнительные CSS-классы                             |

Остальные пропсы — стандартные `React.InputHTMLAttributes<HTMLInputElement>` (кроме `size`, `disabled`, `readOnly`).

---

## variant — цвет

| variant   | Использование                          |
| --------- | -------------------------------------- |
| `default` | Стандартное поле                       |
| `muted`   | Приглушённое, чуть серее фон           |
| `info`    | Информационный контекст                |
| `success` | Успешная валидация                     |
| `warning` | Предупреждение                         |
| `danger`  | Ошибка валидации                       |

---

## size

| size | Высота | Текст    |
| ---- | ------ | -------- |
| `xs` | h-8    | text-xs  |
| `sm` | h-9    | text-sm  |
| `md` | h-10   | text-md  |
| `lg` | h-11   | text-lg  |
| `xl` | h-12   | text-xl  |

Высота совпадает с Button — для выравнивания в формах.

---

## Иконки

При наличии `startIcon` или `endIcon` компонент оборачивается в `<div class="relative">`. Иконки позиционируются абсолютно и оборачиваются в `<span data-icon="true">` для единообразного размера `w-4 h-4`.

---

## Material floating label

При `material={true}` `placeholder` становится плавающей меткой над полем:

- Компонент добавляет `peer` к `<input>` и рендерит `<label>` рядом.
- Метка анимируется вверх при фокусе или наличии значения.
- `id` берётся из `id` или `name`. При использовании `startIcon` метка корректно смещается.

---

## Экспорты

```ts
import { Input } from 'vibe-ui-kit'
import type { InputProps, InputVariant, InputSize, InputMode } from 'vibe-ui-kit'

// tv()-конфиги
import { input, inputWrapper, inputIconSlot, inputIconInner, materialLabel } from 'vibe-ui-kit'
```

---

## Смотрите также

- [field.md](field.md) — обёртка с label и ошибкой
- [input-group.md](input-group.md) — составные поля с аддонами и кнопками
- [../props.md](../props.md) — variant, size, disabled
