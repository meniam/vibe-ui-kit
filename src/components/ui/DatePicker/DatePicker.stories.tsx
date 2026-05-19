import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import { DatePicker } from './DatePicker'

const meta: Meta<typeof DatePicker> = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="flex justify-center p-8">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Поле выбора даты: кнопка-триггер с иконкой календаря + Popover с Calendar внутри.

Дата форматируется в русской локали (\`ru-RU\`). Пока значение не выбрано — отображается \`placeholder\`. После выбора даты Popover закрывается автоматически.

| variant | описание |
|---------|----------|
| \`default\` | стандартная серая рамка |
| \`danger\`  | красная рамка — ошибка валидации |
| \`success\` | зелёная рамка — успешная валидация |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description:
        'Цветовая рамка поля. Используй `danger` для ошибок, `success` — для успешной валидации.',
      control: 'select',
      options: ['default', 'danger', 'success'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'DatePickerVariant' },
      },
    },
    value: {
      description: 'Текущее значение (объект Date). Если не передан — поле показывает placeholder.',
      control: false,
      table: {
        type: { summary: 'Date | undefined' },
      },
    },
    onValueChange: {
      description: 'Колбэк при выборе даты. Принимает `Date | undefined`.',
      control: false,
      table: {
        type: { summary: '(date: Date | undefined) => void' },
      },
    },
    placeholder: {
      description: 'Текст-заглушка, пока дата не выбрана.',
      control: 'text',
      table: {
        defaultValue: { summary: 'Выберите дату...' },
        type: { summary: 'string' },
      },
    },
    disabled: {
      description: 'Отключает поле — блокирует клик, снижает opacity.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для кнопки-триггера.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof DatePicker>

function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>()
  return (
    <DatePicker
      {...(date !== undefined && { value: date })}
      onValueChange={setDate}
      className="w-64"
    />
  )
}

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground — выбор даты',
  parameters: {
    docs: {
      description: {
        story:
          'Базовый пример с управляемым состоянием. Нажми на поле — откроется календарь, выбери дату — она отобразится в русской локали.',
      },
    },
  },
  render: () => <DatePickerDemo />,
}

// ── With value ────────────────────────────────────────────────────────────────

export const WithValue: Story = {
  name: 'State — с выбранной датой',
  parameters: {
    docs: {
      description: {
        story:
          'Поле с предустановленным значением. Дата форматируется через `toLocaleDateString("ru-RU")` — например, «18 мая 2026 г.».',
      },
    },
  },
  render: () => <DatePicker value={new Date()} className="w-64" />,
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story:
          '`disabled` блокирует открытие календаря, устанавливает `cursor-not-allowed` и снижает opacity до 50%.',
      },
    },
  },
  render: () => <DatePicker disabled placeholder="Недоступно" className="w-64" />,
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все состояния рамки',
  parameters: {
    docs: {
      description: {
        story:
          'Три варианта окраски рамки: `default` — нейтральный, `danger` — ошибка валидации, `success` — успешная валидация.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3">
      <DatePicker variant="default" placeholder="default" className="w-64" />
      <DatePicker variant="danger" placeholder="danger — ошибка" className="w-64" />
      <DatePicker variant="success" placeholder="success — ОК" className="w-64" />
    </div>
  ),
}
