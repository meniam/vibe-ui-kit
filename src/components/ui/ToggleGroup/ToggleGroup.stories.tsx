import type { Meta, StoryObj } from '@storybook/react'

import { ToggleGroupItem, ToggleGroupRoot } from './ToggleGroup'

const meta: Meta<typeof ToggleGroupRoot> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroupRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Группа взаимосвязанных кнопок-переключателей на основе Radix UI ToggleGroup.

**type** обязателен и определяет поведение: \`single\` — только одна кнопка активна (аналог radio), \`multiple\` — можно активировать несколько (аналог checkbox).

**size** передаётся через React Context от \`ToggleGroupRoot\` ко всем \`ToggleGroupItem\` автоматически. При необходимости size можно переопределить на отдельном Item.

**Составной API:**
- \`ToggleGroupRoot\` — корневой контейнер; задаёт \`type\`, \`size\` и \`orientation\`
- \`ToggleGroupItem\` — отдельная кнопка группы; \`value\` обязателен

Типовые применения: выравнивание текста, выбор вида отображения (список/сетка), переключение режимов редактора.
        `,
      },
    },
  },
  argTypes: {
    size: {
      description: 'Размер кнопок группы. Применяется ко всем ToggleGroupItem через Context.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'ToggleGroupSize' },
      },
    },
    orientation: {
      description: 'Ориентация группы: горизонтальная или вертикальная.',
      control: 'select',
      options: ['horizontal', 'vertical'],
      table: {
        defaultValue: { summary: 'horizontal' },
        type: { summary: "'horizontal' | 'vertical'" },
      },
    },
    type: {
      description: 'Режим выбора: `single` — одно значение, `multiple` — несколько.',
      control: 'select',
      options: ['single', 'multiple'],
      table: {
        type: { summary: "'single' | 'multiple'" },
      },
    },
    disabled: {
      description: 'Отключает всю группу.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof ToggleGroupRoot>

export const Default: Story = {
  name: 'Default — выравнивание текста',
  parameters: {
    docs: {
      description: {
        story:
          'Классический пример: выбор выравнивания текста в режиме `single`. Одновременно активна только одна кнопка.',
      },
    },
  },
  render: () => (
    <ToggleGroupRoot type="single" defaultValue="center">
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="center">Center</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroupRoot>
  ),
}

export const SingleType: Story = {
  name: 'Type single — одиночный выбор',
  parameters: {
    docs: {
      description: {
        story:
          '`type="single"` — поведение как у radio group: нажатие на активную кнопку снимает выбор.',
      },
    },
  },
  render: () => (
    <ToggleGroupRoot type="single" defaultValue="center">
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="center">Center</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroupRoot>
  ),
}

export const MultipleType: Story = {
  name: 'Type multiple — множественный выбор',
  parameters: {
    docs: {
      description: {
        story:
          '`type="multiple"` — поведение как у checkbox group: можно активировать несколько кнопок одновременно. Используй для форматирования текста (жирный + курсив).',
      },
    },
  },
  render: () => (
    <ToggleGroupRoot type="multiple" defaultValue={['bold', 'italic']}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroupRoot>
  ),
}

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров группы. Size задаётся на `ToggleGroupRoot` и автоматически распространяется на все Item через Context.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <ToggleGroupRoot key={s} type="single" size={s} defaultValue="b">
          <ToggleGroupItem value="a">A</ToggleGroupItem>
          <ToggleGroupItem value="b">B</ToggleGroupItem>
          <ToggleGroupItem value="c">C</ToggleGroupItem>
        </ToggleGroupRoot>
      ))}
    </div>
  ),
}

export const Vertical: Story = {
  name: 'Vertical — вертикальная ориентация',
  parameters: {
    docs: {
      description: {
        story:
          '`orientation="vertical"` выстраивает кнопки в столбец. Используй для боковых панелей и вертикальных навигационных меню.',
      },
    },
  },
  render: () => (
    <ToggleGroupRoot type="single" orientation="vertical" defaultValue="option1">
      <ToggleGroupItem value="option1">Option 1</ToggleGroupItem>
      <ToggleGroupItem value="option2">Option 2</ToggleGroupItem>
      <ToggleGroupItem value="option3">Option 3</ToggleGroupItem>
    </ToggleGroupRoot>
  ),
}
