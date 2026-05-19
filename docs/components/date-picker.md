# DatePicker

Поле выбора даты: кнопка-триггер с иконкой календаря, открывающая `Popover` с компонентом `Calendar`. Дата форматируется на русском языке.

---

## Использование

```tsx
import { DatePicker } from 'vibe-ui-kit'

const [date, setDate] = React.useState<Date | undefined>()

// Базовое
<DatePicker value={date} onValueChange={setDate} />

// С кастомным плейсхолдером
<DatePicker
  value={date}
  onValueChange={setDate}
  placeholder="Выберите дату рождения..."
/>

// Варианты состояния поля
<DatePicker value={date} onValueChange={setDate} variant="danger" />
<DatePicker value={date} onValueChange={setDate} variant="success" />

// Отключённое
<DatePicker value={date} onValueChange={setDate} disabled />
```

---

## Пропсы

| Проп            | Тип                                | По умолчанию         | Описание                                        |
| --------------- | ---------------------------------- | -------------------- | ----------------------------------------------- |
| `value`         | `Date`                             | —                    | Выбранная дата                                  |
| `onValueChange` | `(date: Date \| undefined) => void`| —                    | Колбэк при выборе или сбросе даты               |
| `placeholder`   | `string`                           | `'Выберите дату...'` | Текст при отсутствии значения                   |
| `variant`       | `DatePickerVariant`                | `'default'`          | Цвет рамки триггера: default, danger, success   |
| `disabled`      | `boolean`                          | `false`              | Отключает компонент                             |
| `className`     | `string`                           | —                    | Дополнительные классы на кнопке-триггере        |

---

## variant — цвет рамки

| variant   | Рамка                 | Использование                    |
| --------- | --------------------- | -------------------------------- |
| `default` | `border-default-200`  | Стандартное поле                 |
| `danger`  | `border-danger-300`   | Ошибка валидации                 |
| `success` | `border-success-300`  | Успешная валидация               |

---

## Форматирование даты

Выбранная дата отображается через `toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })`. Пример: `15 января 2025 г.`

---

## Экспорты

```ts
import { DatePicker } from 'vibe-ui-kit'
import type { DatePickerProps, DatePickerVariant } from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Calendar/` — компонент календаря внутри
