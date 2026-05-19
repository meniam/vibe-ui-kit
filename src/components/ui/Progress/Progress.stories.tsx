import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import { Progress } from './Progress'

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Горизонтальная полоса прогресса с поддержкой цветовых вариантов и размеров.

Рендерится как \`<div role="progressbar">\` с aria-атрибутами (\`aria-valuenow\`, \`aria-valuemin\`, \`aria-valuemax\`). Значение \`value\` автоматически зажимается в диапазон \`[0, max]\`.

| вариант | описание |
|---------|----------|
| \`default\` | нейтральный серый |
| \`primary\` | основной синий — для общего прогресса |
| \`success\` | зелёный — для успешно завершённых задач |
| \`warning\` | жёлтый — для предупреждений |
| \`danger\` | красный — для ошибок или критических значений |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра полосы прогресса.',
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'primary' },
        type: { summary: 'ProgressVariant' },
      },
    },
    size: {
      description: 'Высота полосы прогресса.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'ProgressSize' },
      },
    },
    value: {
      description: 'Текущее значение прогресса. Зажимается в диапазон [0, max].',
      control: { type: 'range', min: 0, max: 100 },
      table: {
        defaultValue: { summary: '0' },
        type: { summary: 'number' },
      },
    },
    max: {
      description: 'Максимальное значение прогресса.',
      control: 'number',
      table: {
        defaultValue: { summary: '100' },
        type: { summary: 'number' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для корневого элемента (например, задать ширину).',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Progress>

// ── Playground ────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример. Используй Controls внизу для изменения пропсов. Задай width через className (например, \`w-64\`).',
      },
    },
  },
  args: { value: 60, variant: 'primary', size: 'md' },
  render: (args) => <Progress {...args} className="w-64" />,
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Пять цветовых палитр при значении 65%. Выбирай вариант по смыслу: \`success\` — задача выполнена, \`danger\` — превышен лимит, \`warning\` — близко к пределу.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-64">
      {(['default', 'primary', 'success', 'warning', 'danger'] as const).map((v) => (
        <div key={v} className="flex flex-col gap-1">
          <span className="text-xs text-default-500">{v}</span>
          <Progress value={65} variant={v} />
        </div>
      ))}
    </div>
  ),
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять высот полосы: от тонкой \`xs\` (h-1) до крупной \`xl\`. Используй меньшие размеры в компактных интерфейсах, большие — для акцентов.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-64">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex flex-col gap-1">
          <span className="text-xs text-default-400">{s}</span>
          <Progress value={50} size={s} />
        </div>
      ))}
    </div>
  ),
}

// ── Animated ──────────────────────────────────────────────────────────────────

function AnimatedDemo() {
  const [value, setValue] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setValue((v) => {
        return v >= 100 ? 0 : v + 5
      })
    }, 200)
    return () => {
      clearInterval(interval)
    }
  }, [])

  return <Progress value={value} variant="primary" className="w-64" />
}

export const Animated: Story = {
  name: 'Animated — анимированный прогресс',
  parameters: {
    docs: {
      description: {
        story:
          'Прогресс с плавной анимацией через CSS transition. Обновляй \`value\` через \`useState\` — компонент анимирует переход автоматически.',
      },
    },
  },
  render: () => <AnimatedDemo />,
}
