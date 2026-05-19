import type { Meta, StoryObj } from '@storybook/react'

import { Toggle } from './Toggle'

const BoldIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4"
  >
    <path
      fillRule="evenodd"
      d="M6 4a1 1 0 0 1 1-1h6a4 4 0 0 1 2.813 6.838A4.5 4.5 0 0 1 12.5 19H7a1 1 0 0 1-1-1V4Zm2 8v5h4.5a2.5 2.5 0 0 0 0-5H8Zm0-2h4a2 2 0 1 0 0-4H8v4Z"
      clipRule="evenodd"
    />
  </svg>
)

const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Кнопка с двумя состояниями вкл/выкл на основе Radix UI Toggle.

**variant** определяет цветовую палитру активного состояния (\`data-[state=on]\`). **mode** задаёт визуальный стиль (аналогично Button). **size** управляет размером.

Поддерживает иконки через \`startIcon\` / \`endIcon\` с \`data-icon="true"\`. Управляемый режим: \`pressed\` + \`onPressedChange\`. Неуправляемый: \`defaultPressed\`.

| mode | описание |
|------|----------|
| \`solid\` | заливка при активном состоянии |
| \`outline\` | рамка + заливка при активном состоянии |
| \`ghost\` | прозрачный, цвет при активном состоянии |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра активного состояния.',
      control: 'select',
      options: [
        'default',
        'primary',
        'secondary',
        'success',
        'warning',
        'danger',
        'info',
        'light',
        'dark',
        'muted',
      ],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'ToggleVariant' },
      },
    },
    mode: {
      description: 'Визуальный стиль кнопки.',
      control: 'select',
      options: ['solid', 'outline', 'ghost'],
      table: {
        defaultValue: { summary: 'outline' },
        type: { summary: 'ToggleMode' },
      },
    },
    size: {
      description: 'Размер кнопки.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'ToggleSize' },
      },
    },
    pressed: {
      description: 'Управляемое состояние (вкл/выкл). Используй вместе с `onPressedChange`.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    defaultPressed: {
      description: 'Начальное состояние в неуправляемом режиме.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      description: 'Отключает кнопку.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      description: 'Содержимое кнопки — текст или иконка.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Toggle>

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример. Используй Controls внизу для изменения variant, mode, size и состояния.',
      },
    },
  },
  args: { variant: 'default', mode: 'outline', size: 'md', children: 'Bold' },
}

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Десять цветовых вариантов в режиме `outline` с активным состоянием. Используй `primary` для основных действий, `danger` — для деструктивных.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2 p-4">
      {(
        [
          'default',
          'primary',
          'secondary',
          'success',
          'warning',
          'danger',
          'info',
          'light',
          'dark',
          'muted',
        ] as const
      ).map((v) => (
        <Toggle key={v} variant={v} mode="outline" defaultPressed>
          {v}
        </Toggle>
      ))}
    </div>
  ),
}

export const AllModes: Story = {
  name: 'Modes — все стили',
  parameters: {
    docs: {
      description: {
        story:
          'Три режима на пяти вариантах. `solid` — максимально явный, `outline` — стандартный выбор для тулбаров, `ghost` — минималистичный.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 p-4">
      {(['solid', 'outline', 'ghost'] as const).map((m) => (
        <div key={m} className="flex flex-wrap gap-2">
          <span className="text-xs text-default-400 w-14 self-center">{m}</span>
          {(['default', 'primary', 'success', 'warning', 'danger'] as const).map((v) => (
            <Toggle key={v} variant={v} mode={m} defaultPressed>
              {v}
            </Toggle>
          ))}
        </div>
      ))}
    </div>
  ),
}

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров кнопки. `xs`/`sm` — для компактных тулбаров, `lg`/`xl` — для крупных интерфейсов.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-2 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Toggle key={s} size={s} variant="primary" mode="outline">
          {s}
        </Toggle>
      ))}
    </div>
  ),
}

export const WithIcon: Story = {
  name: 'С иконкой — форматирование',
  parameters: {
    docs: {
      description: {
        story:
          'Toggle с иконкой вместо текста — классический паттерн для тулбаров форматирования (жирный, курсив, подчёркивание).',
      },
    },
  },
  render: () => (
    <div className="flex gap-2 p-4">
      <Toggle variant="default" mode="ghost">
        <BoldIcon />
      </Toggle>
      <Toggle variant="primary" mode="ghost" defaultPressed>
        <BoldIcon />
      </Toggle>
    </div>
  ),
}
