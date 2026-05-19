# Checkbox

Чекбокс на базе Radix UI с поддержкой цветовых вариантов, размеров и состояния `indeterminate`.

---

## Использование

```tsx
import { Checkbox } from 'vibe-ui-kit'

// Базовое (неуправляемое)
<Checkbox />

// Управляемое
<Checkbox checked={isChecked} onCheckedChange={setIsChecked} />

// Indeterminate
<Checkbox checked="indeterminate" />

// Варианты цвета
<Checkbox variant="primary" />
<Checkbox variant="success" />
<Checkbox variant="danger" />

// Размеры
<Checkbox size="sm" />
<Checkbox size="lg" />

// Отключённый
<Checkbox disabled />

// С лейблом (через htmlFor)
<label className="flex items-center gap-2">
  <Checkbox id="agree" />
  <span>Согласен с условиями</span>
</label>
```

---

## Пропсы

| Проп              | Тип               | По умолчанию | Описание                                      |
| ----------------- | ----------------- | ------------ | --------------------------------------------- |
| `variant`         | `CheckboxVariant` | `'primary'`  | Цвет чекбокса                                 |
| `size`            | `CheckboxSize`    | `'md'`       | Размер                                        |
| `checked`         | `boolean \| 'indeterminate'` | —  | Состояние (управляемый режим)                 |
| `defaultChecked`  | `boolean`         | —            | Начальное состояние (неуправляемый режим)     |
| `onCheckedChange` | `(checked: boolean \| 'indeterminate') => void` | — | Обработчик смены состояния |
| `disabled`        | `boolean`         | `false`      | Отключает чекбокс                             |
| `required`        | `boolean`         | `false`      | Обязательное поле                             |
| `name`            | `string`          | —            | Имя в форме                                   |
| `value`           | `string`          | —            | Значение в форме                              |
| `className`       | `string`          | —            | Дополнительные CSS-классы                     |

---

## variant — цвет

| variant   | Цвет при checked/indeterminate |
| --------- | ------------------------------ |
| `default` | `bg-default-800`               |
| `primary` | `bg-primary-600`               |
| `success` | `bg-success-600`               |
| `warning` | `bg-warning-500`               |
| `danger`  | `bg-danger-600`                |

---

## size

| size | Размер чекбокса | Иконка         |
| ---- | --------------- | -------------- |
| xs   | 12×12 px        | 10×10 px       |
| sm   | 16×16 px        | 12×12 px       |
| md   | 20×20 px        | 14×14 px       |
| lg   | 24×24 px        | 16×16 px       |
| xl   | 28×28 px        | 20×20 px       |

---

## Состояния

- **checked** — залитый фон цвета `variant`, белая галочка
- **indeterminate** — залитый фон цвета `variant`, белый минус
- **disabled** — `opacity-50 cursor-not-allowed`
- **focus-visible** — `ring-2 ring-offset-2` цвета `variant`

---

## Экспорты

```ts
import { Checkbox } from 'vibe-ui-kit'
import type { CheckboxProps, CheckboxVariant, CheckboxSize } from 'vibe-ui-kit'

// tv()-конфиги для расширения
import { checkboxRoot, checkboxIndicator } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Checkbox/Checkbox.tsx` — реализация
