import type { Meta, StoryObj } from '@storybook/react'

import { Slider } from './Slider'

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Ползунок выбора числового значения на основе Radix UI Slider.

**variant** определяет цвет заполненной части трека и бегунка. **size** задаёт высоту трека и размер бегунка. Удобный враппер \`Slider\` автоматически собирает \`SliderRoot + SliderTrack + SliderRange + SliderThumb\`.

Для диапазонного выбора (range) передай массив из двух значений в \`defaultValue\` — количество бегунков определяется по длине массива.

| variant | цвет заливки |
|---------|-------------|
| \`default\` | нейтральный тёмный |
| \`primary\` | основной синий |
| \`success\` | зелёный |
| \`warning\` | жёлтый |
| \`danger\` | красный |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра заполненной части трека и бегунка.',
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'primary' },
        type: { summary: 'SliderVariant' },
      },
    },
    size: {
      description: 'Размер трека и бегунка.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'SliderSize' },
      },
    },
    disabled: {
      description: 'Отключает ползунок — бегунок становится неинтерактивным.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    min: {
      description: 'Минимальное значение диапазона.',
      control: 'number',
      table: {
        defaultValue: { summary: '0' },
        type: { summary: 'number' },
      },
    },
    max: {
      description: 'Максимальное значение диапазона.',
      control: 'number',
      table: {
        defaultValue: { summary: '100' },
        type: { summary: 'number' },
      },
    },
    step: {
      description: 'Шаг изменения значения.',
      control: 'number',
      table: {
        defaultValue: { summary: '1' },
        type: { summary: 'number' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Slider>

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример. Используй Controls внизу для изменения variant, size и других пропсов.',
      },
    },
  },
  args: { variant: 'primary', size: 'md', defaultValue: [50], min: 0, max: 100 },
  render: (args) => <Slider {...args} className="w-64" />,
}

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Пять цветовых вариантов трека. `primary` — для основных настроек, `danger` — для критических параметров (например, громкость предупреждения).',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 p-4 w-64">
      {(['default', 'primary', 'success', 'warning', 'danger'] as const).map((v) => (
        <div key={v} className="flex flex-col gap-1">
          <span className="text-xs text-default-500">{v}</span>
          <Slider variant={v} defaultValue={[60]} />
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
        story: 'Пять размеров от `xs` до `xl`. Размер влияет на высоту трека и диаметр бегунка.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 p-4 w-64">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex flex-col gap-1">
          <span className="text-xs text-default-400">{s}</span>
          <Slider size={s} defaultValue={[40]} />
        </div>
      ))}
    </div>
  ),
}

export const Range: Story = {
  name: 'Range — диапазон двух значений',
  parameters: {
    docs: {
      description: {
        story:
          'Передай два значения в `defaultValue` для диапазонного слайдера — появятся два бегунка. Используй для выбора ценового диапазона, временного промежутка и т.п.',
      },
    },
  },
  render: () => (
    <div className="p-4 w-64">
      <Slider defaultValue={[25, 75]} min={0} max={100} />
    </div>
  ),
}

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story:
          '`disabled` делает ползунок неинтерактивным: бегунок теряет pointer-events, opacity снижается до 50%.',
      },
    },
  },
  render: () => <Slider defaultValue={[40]} disabled className="w-64" />,
}
