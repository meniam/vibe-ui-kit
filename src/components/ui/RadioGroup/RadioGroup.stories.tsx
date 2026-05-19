import type { Meta, StoryObj } from '@storybook/react'

import { RadioGroupItem, RadioGroupRoot } from './RadioGroup'

import { Label } from '@/components/ui/Label'

const meta: Meta<typeof RadioGroupRoot> = {
  title: 'Components/RadioGroup',
  component: RadioGroupRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Группа radio-кнопок (на основе Radix UI RadioGroup) с поддержкой цветовых вариантов и размеров.

Составной API:
- **RadioGroupRoot** — корневой контейнер; управляет состоянием выбора, задаёт \`variant\` и \`size\` для всех вложенных Item через React Context.
- **RadioGroupItem** — отдельная radio-кнопка; может локально переопределить \`variant\` и \`size\`.

Поддерживает клавиатурную навигацию (стрелки) и \`defaultValue\` / \`value\` для неконтролируемого и контролируемого режимов.

| orientation | описание |
|-------------|----------|
| \`vertical\` | пункты расположены вертикально (по умолчанию) |
| \`horizontal\` | пункты расположены горизонтально в ряд |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра radio-кнопок. Задаётся на Root и применяется ко всем Item.',
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'primary' },
        type: { summary: 'RadioGroupVariant' },
      },
    },
    size: {
      description: 'Размер radio-кнопок. Задаётся на Root и применяется ко всем Item.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'RadioGroupSize' },
      },
    },
    orientation: {
      description: 'Направление расположения пунктов: вертикальное или горизонтальное.',
      control: 'select',
      options: ['vertical', 'horizontal'],
      table: {
        defaultValue: { summary: 'vertical' },
        type: { summary: "'vertical' | 'horizontal'" },
      },
    },
    defaultValue: {
      description: 'Начальное выбранное значение (неконтролируемый режим).',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    value: {
      description: 'Текущее выбранное значение (контролируемый режим).',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    disabled: {
      description: 'Отключает всю группу radio-кнопок.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof RadioGroupRoot>

// ── Playground ────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример RadioGroup. Используй Controls для изменения variant, size и orientation.',
      },
    },
  },
  args: { variant: 'primary', size: 'md', defaultValue: 'react' },
  render: (args) => (
    <RadioGroupRoot {...args}>
      <RadioGroupItem value="react" />
      <RadioGroupItem value="vue" />
      <RadioGroupItem value="angular" />
    </RadioGroupRoot>
  ),
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Пять цветовых палитр radio-кнопок. \`primary\` — для стандартных форм, \`danger\` — для критических выборов, \`success\` — для подтверждений.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-6 p-4">
      {(['default', 'primary', 'success', 'warning', 'danger'] as const).map((v) => (
        <div key={v} className="flex flex-col gap-1">
          <span className="text-xs text-default-500">{v}</span>
          <RadioGroupRoot variant={v} defaultValue="a">
            <RadioGroupItem value="a" />
            <RadioGroupItem value="b" />
          </RadioGroupRoot>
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
          'Пять размеров radio-кнопок: от \`xs\` до \`xl\`. Выбирай в зависимости от плотности интерфейса — \`xs\`/\`sm\` для компактных форм, \`lg\`/\`xl\` для мобильных.',
      },
    },
  },
  render: () => (
    <div className="flex gap-6 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex flex-col gap-1">
          <span className="text-xs text-default-400">{s}</span>
          <RadioGroupRoot size={s} defaultValue="a">
            <RadioGroupItem value="a" />
            <RadioGroupItem value="b" />
          </RadioGroupRoot>
        </div>
      ))}
    </div>
  ),
}

// ── Horizontal ────────────────────────────────────────────────────────────────

export const Horizontal: Story = {
  name: 'Horizontal — горизонтальная ориентация',
  parameters: {
    docs: {
      description: {
        story:
          'Горизонтальная ориентация — удобна для небольшого количества вариантов (2-4 пункта) в строчных формах и фильтрах.',
      },
    },
  },
  render: () => (
    <RadioGroupRoot orientation="horizontal" defaultValue="react">
      <RadioGroupItem value="react" />
      <RadioGroupItem value="vue" />
      <RadioGroupItem value="angular" />
    </RadioGroupRoot>
  ),
}

// ── With Labels ───────────────────────────────────────────────────────────────

export const WithLabels: Story = {
  name: 'С метками — связка с Label',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартный паттерн формы: RadioGroupItem с \`id\` связывается с Label через \`htmlFor\`. Клик по тексту также выбирает radio-кнопку.',
      },
    },
  },
  render: () => (
    <RadioGroupRoot defaultValue="react" className="gap-3">
      {[
        { value: 'react', label: 'React' },
        { value: 'vue', label: 'Vue' },
        { value: 'angular', label: 'Angular' },
      ].map(({ value, label }) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem value={value} id={`radio-${value}`} />
          <Label htmlFor={`radio-${value}`}>{label}</Label>
        </div>
      ))}
    </RadioGroupRoot>
  ),
}
