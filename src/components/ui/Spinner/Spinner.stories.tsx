import type { Meta, StoryObj } from '@storybook/react'

import { Spinner } from './Spinner'

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Анимированный индикатор загрузки (SVG с вращением).

Рендерится как \`<svg aria-hidden="true">\`. Цвет задаётся через \`currentColor\` — наследуется от родителя или управляется через **variant**. Используй внутри кнопок, форм, страниц при асинхронных операциях.

**variant** определяет цвет спиннера, **size** — физический размер SVG.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цвет спиннера. Без variant наследует currentColor от родителя.',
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
        defaultValue: { summary: 'undefined (наследует currentColor)' },
        type: { summary: 'SpinnerVariant' },
      },
    },
    size: {
      description: 'Физический размер SVG-иконки.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'SpinnerSize' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Spinner>

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Интерактивный пример. Используй Controls внизу для изменения variant и size.',
      },
    },
  },
  args: { variant: 'primary', size: 'md' },
}

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Десять цветовых вариантов. `primary` — для основных загрузок, `muted` или `light` — для фонового контента.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-4 p-4">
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
        <div key={v} className="flex flex-col items-center gap-1">
          <Spinner variant={v} size="lg" />
          <span className="text-xs text-default-500">{v}</span>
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
          'Пять размеров от `xs` (h-3/w-3) до `xl` (h-6/w-6). Подбирай под контекст: `xs`/`sm` — внутри кнопки, `lg`/`xl` — для полноэкранных состояний.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-4 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex flex-col items-center gap-1">
          <Spinner variant="primary" size={s} />
          <span className="text-xs text-default-500">{s}</span>
        </div>
      ))}
    </div>
  ),
}

export const InContext: Story = {
  name: 'В контексте — внутри кнопки и текста',
  parameters: {
    docs: {
      description: {
        story:
          'Примеры использования Spinner рядом с текстом и в разных контейнерах. Spinner наследует цвет от родителя, если variant не задан.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center gap-2 text-primary-600">
        <Spinner size="sm" />
        <span className="text-sm">Загрузка данных...</span>
      </div>
      <div className="flex items-center gap-2 text-success-600">
        <Spinner size="sm" />
        <span className="text-sm">Сохранение...</span>
      </div>
      <div className="flex items-center gap-2 text-default-400">
        <Spinner size="xs" />
        <span className="text-xs text-default-400">Синхронизация</span>
      </div>
    </div>
  ),
}
