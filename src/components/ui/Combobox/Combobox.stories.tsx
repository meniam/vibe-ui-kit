import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import { Combobox } from './Combobox'

const frameworks = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'SolidJS' },
  { value: 'qwik', label: 'Qwik' },
]

const meta: Meta<typeof Combobox> = {
  title: 'Components/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Поле выбора с поиском: **Popover** + **Command** внутри. Позволяет искать и выбирать значения из списка.

Повторный выбор уже выбранного значения снимает выделение (передаёт пустую строку в \`onValueChange\`).
Ширина дропдауна автоматически совпадает с шириной триггера через CSS-переменную
\`--radix-popover-trigger-width\`.
        `,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center p-8">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    options: {
      description: 'Массив опций для выбора: `{ value: string, label: string }[]`.',
      control: false,
      table: {
        type: { summary: 'ComboboxOption[]' },
      },
    },
    value: {
      description: 'Текущее выбранное значение (управляемый режим).',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    onValueChange: {
      description:
        'Колбэк при выборе или сбросе значения. Получает пустую строку при повторном выборе.',
      control: false,
      table: {
        type: { summary: '(value: string) => void' },
      },
    },
    placeholder: {
      description: 'Текст-заглушка при отсутствии выбранного значения.',
      control: 'text',
      table: {
        defaultValue: { summary: '"Выберите..."' },
        type: { summary: 'string' },
      },
    },
    searchPlaceholder: {
      description: 'Текст-заглушка поля поиска внутри дропдауна.',
      control: 'text',
      table: {
        defaultValue: { summary: '"Поиск..."' },
        type: { summary: 'string' },
      },
    },
    emptyText: {
      description: 'Текст при отсутствии результатов поиска.',
      control: 'text',
      table: {
        defaultValue: { summary: '"Ничего не найдено."' },
        type: { summary: 'string' },
      },
    },
    size: {
      description: 'Размер триггера-кнопки.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'ComboboxSize' },
      },
    },
    disabled: {
      description: 'Отключает компонент.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для триггера.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Combobox>

// ── Default ───────────────────────────────────────────────────────────────────

function ComboboxDemo() {
  const [value, setValue] = React.useState('')
  return (
    <Combobox
      options={frameworks}
      value={value}
      onValueChange={setValue}
      placeholder="Выберите фреймворк..."
      className="w-64"
    />
  )
}

export const Default: Story = {
  name: 'Default — выбор из списка',
  parameters: {
    docs: {
      description: {
        story:
          'Базовый Combobox с поиском по списку. Повторный клик на выбранном элементе снимает выделение.',
      },
    },
  },
  render: () => <ComboboxDemo />,
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

function ComboboxSizeDemo({ size }: { size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' }) {
  const [value, setValue] = React.useState('')
  return (
    <Combobox
      options={frameworks}
      value={value}
      onValueChange={setValue}
      placeholder="Выберите..."
      size={size}
      className="w-64"
    />
  )
}

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров триггера: `xs` (h-8), `sm` (h-9), `md` (h-10), `lg` (h-11), `xl` (h-12). Размер не влияет на содержимое дропдауна.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex items-center gap-3">
          <span className="w-8 text-xs text-default-500">{s}</span>
          <ComboboxSizeDemo size={s} />
        </div>
      ))}
    </div>
  ),
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story: 'Отключённый Combobox: cursor-not-allowed, opacity 50%, клик не открывает дропдаун.',
      },
    },
  },
  render: () => (
    <Combobox options={frameworks} disabled placeholder="Недоступно" className="w-64" />
  ),
}
