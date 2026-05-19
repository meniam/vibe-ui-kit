# Calendar

Компонент выбора даты на основе `react-day-picker`. Поддерживает одиночный выбор, диапазон и множественный выбор. Стилизуется через объект `classNames`, переданный в `DayPicker`.

---

## Использование

```tsx
import { Calendar } from 'vibe-ui-kit'
import * as React from 'react'

// Одиночный выбор
function SinglePicker() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-md border border-default-200"
    />
  )
}

// Диапазон дат
<Calendar mode="range" className="rounded-md border border-default-200" />

// Множественный выбор
<Calendar mode="multiple" className="rounded-md border border-default-200" />

// Ограничение диапазона дат
<Calendar
  mode="single"
  selected={date}
  onSelect={setDate}
  disabled={{ before: new Date() }}
/>
```

---

## Пропсы

`CalendarProps` — полный `DayPickerProps` из `react-day-picker`. Ключевые:

| Проп              | Тип                                  | По умолчанию | Описание                                    |
| ----------------- | ------------------------------------ | ------------ | ------------------------------------------- |
| `mode`            | `'single' \| 'range' \| 'multiple'` | —            | Режим выбора дат                            |
| `selected`        | `Date \| Date[] \| DateRange`        | —            | Выбранная дата / даты / диапазон            |
| `onSelect`        | `function`                           | —            | Колбэк при выборе                           |
| `showOutsideDays` | `boolean`                            | `true`       | Показывать дни соседних месяцев             |
| `disabled`        | `Matcher \| Matcher[]`               | —            | Ограничение выбираемых дат                  |
| `className`       | `string`                             | —            | CSS-классы на корневом элементе             |
| `classNames`      | `object`                             | —            | Переопределение стилей отдельных элементов  |

---

## mode — режим выбора

| mode       | Тип `selected`  | Описание                                    |
| ---------- | --------------- | ------------------------------------------- |
| `single`   | `Date`          | Одна дата                                   |
| `multiple` | `Date[]`        | Несколько дат                               |
| `range`    | `DateRange`     | Диапазон: `{ from: Date, to?: Date }`       |

---

## Переопределение стилей

Стили заданы через объект `calendarClassNames`, который передаётся в `DayPicker` как `classNames`. Для переопределения отдельных элементов передайте свой объект — он мержится с дефолтным:

```tsx
<Calendar
  mode="single"
  selected={date}
  onSelect={setDate}
  classNames={{
    selected: '!bg-success-600 !text-white rounded-md',
  }}
/>
```

Доступные ключи: `root`, `months`, `month`, `month_caption`, `caption_label`, `nav`, `button_previous`, `button_next`, `month_grid`, `weekdays`, `weekday`, `week`, `day`, `day_button`, `selected`, `today`, `outside`, `disabled`, `range_start`, `range_end`, `range_middle`, `hidden`.

---

## Экспорты

```ts
import { Calendar } from 'vibe-ui-kit'
import type { CalendarProps } from 'vibe-ui-kit'

// Объект classNames для кастомизации или расширения
import { calendarClassNames } from 'vibe-ui-kit'
```

---

## Смотрите также

- `src/components/ui/Calendar/Calendar.variants.ts` — объект `calendarClassNames`
- `src/components/ui/Calendar/Calendar.tsx` — реализация
