import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import { Calendar } from './Calendar'

const meta: Meta<typeof Calendar> = {
  title: 'Components/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Виджет выбора даты на базе react-day-picker (DayPicker v9).

Принимает все пропы \`DayPickerProps\`. Кастомный \`Chevron\`-компонент используется для кнопок навигации по месяцам.

**Режимы выбора (prop \`mode\`):**

| mode | описание |
|------|----------|
| \`single\` | выбор одной даты |
| \`multiple\` | выбор нескольких дат |
| \`range\` | выбор диапазона (начало + конец) |

Стилизация — через \`classNames\` prop (мержится с внутренним \`calendarClassNames\`).
Выбранная дата подсвечивается \`primary-600\`, сегодняшний день — \`default-100\`.
        `,
      },
    },
  },
  argTypes: {
    mode: {
      description: 'Режим выбора: одна дата, несколько или диапазон.',
      control: 'select',
      options: ['single', 'multiple', 'range'],
      table: {
        type: { summary: "'single' | 'multiple' | 'range'" },
      },
    },
    showOutsideDays: {
      description: 'Показывать ли дни соседних месяцев в текущей сетке.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для корневого элемента.',
      control: 'text',
    },
    classNames: {
      description: 'Переопределение отдельных классов (мержится с `calendarClassNames`).',
      control: false,
      table: {
        type: { summary: 'ClassNames' },
      },
    },
    selected: {
      description: 'Выбранная дата / массив дат / диапазон (зависит от `mode`).',
      control: false,
    },
    onSelect: {
      description: 'Коллбэк при выборе даты.',
      control: false,
    },
  },
}

export default meta
type Story = StoryObj<typeof Calendar>

// ── Single ────────────────────────────────────────────────────────────────────

function SingleDemo() {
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

export const Single: Story = {
  name: 'Single — выбор одной даты',
  parameters: {
    docs: {
      description: {
        story:
          '`mode="single"` — стандартный date picker. Текущая дата подсвечивается серым, выбранная — синим. Используй с `useState<Date | undefined>`.',
      },
    },
  },
  render: () => <SingleDemo />,
}

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = { ...Single }

// ── Range ─────────────────────────────────────────────────────────────────────

export const Range: Story = {
  name: 'Range — выбор диапазона',
  parameters: {
    docs: {
      description: {
        story:
          '`mode="range"` — выбор диапазона дат. Первый клик фиксирует начало, второй — конец. Промежуточные дни подсвечиваются `primary-100`.',
      },
    },
  },
  render: () => <Calendar mode="range" className="rounded-md border border-default-200" />,
}

// ── Multiple ──────────────────────────────────────────────────────────────────

export const Multiple: Story = {
  name: 'Multiple — выбор нескольких дат',
  parameters: {
    docs: {
      description: {
        story:
          '`mode="multiple"` — произвольный выбор нескольких дат. Повторный клик снимает выделение. Используй для планировщиков встреч и расписаний.',
      },
    },
  },
  render: () => <Calendar mode="multiple" className="rounded-md border border-default-200" />,
}

// ── Without Outside Days ──────────────────────────────────────────────────────

export const WithoutOutsideDays: Story = {
  name: 'showOutsideDays — скрыть дни соседних месяцев',
  parameters: {
    docs: {
      description: {
        story:
          '`showOutsideDays={false}` скрывает дни соседних месяцев, делая сетку компактнее. Используй, когда важна чистота интерфейса.',
      },
    },
  },
  render: () => (
    <Calendar
      mode="single"
      showOutsideDays={false}
      className="rounded-md border border-default-200"
    />
  ),
}
