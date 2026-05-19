import type { Meta, StoryObj } from '@storybook/react'

import { ScrollArea } from './ScrollArea'

const meta: Meta<typeof ScrollArea> = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Кастомная прокручиваемая область (на основе Radix UI ScrollArea) с нативным поведением и кастомным стилем полосы прокрутки.

Удобный компонент **ScrollArea** оборачивает всё дерево — достаточно передать \`className\` с высотой/шириной и \`children\`.

Для тонкой настройки доступен составной API: \`ScrollAreaRoot\`, \`ScrollAreaViewport\`, \`ScrollAreaScrollbar\`, \`ScrollAreaThumb\`, \`ScrollAreaCorner\`.

| orientation | описание |
|-------------|----------|
| \`vertical\` | только вертикальная прокрутка (по умолчанию) |
| \`horizontal\` | только горизонтальная прокрутка |
| \`both\` | обе полосы прокрутки одновременно |
        `,
      },
    },
  },
  argTypes: {
    orientation: {
      description: 'Определяет, какие полосы прокрутки отображаются.',
      control: 'select',
      options: ['vertical', 'horizontal', 'both'],
      table: {
        defaultValue: { summary: 'vertical' },
        type: { summary: "'vertical' | 'horizontal' | 'both'" },
      },
    },
    viewportClassName: {
      description: 'Дополнительные CSS-классы для внутреннего Viewport-элемента.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    className: {
      description:
        'CSS-классы для корневого элемента. Задавай здесь высоту и ширину области прокрутки.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof ScrollArea>

const tags = Array.from({ length: 50 }, (_, i) => `Тег ${String(i + 1)}`)

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — вертикальная прокрутка',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартная вертикальная прокрутка. Зафиксируй высоту через className (\`h-48\`), а содержимое пусть выходит за пределы — полоса появится автоматически.',
      },
    },
  },
  render: () => (
    <ScrollArea className="h-48 w-64 rounded-md border border-default-200 p-4">
      <div className="space-y-2">
        {tags.slice(0, 20).map((tag) => (
          <div key={tag} className="text-sm text-default-700">
            {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

// ── Horizontal ────────────────────────────────────────────────────────────────

export const Horizontal: Story = {
  name: 'Horizontal — горизонтальная прокрутка',
  parameters: {
    docs: {
      description: {
        story:
          'Горизонтальная прокрутка — полезна для таблиц, галерей и широких карточек. Задай фиксированную ширину контейнера, содержимое сделай шире.',
      },
    },
  },
  render: () => (
    <ScrollArea className="w-64 rounded-md border border-default-200 p-4" orientation="horizontal">
      <div className="flex gap-4" style={{ width: '800px' }}>
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className="shrink-0 w-32 h-16 rounded-md bg-default-100 flex items-center justify-center text-sm text-default-600"
          >
            Элемент {i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

// ── Both ──────────────────────────────────────────────────────────────────────

export const Both: Story = {
  name: 'Both — обе оси',
  parameters: {
    docs: {
      description: {
        story:
          'Прокрутка по обоим осям одновременно. Используй для больших таблиц или схем, где содержимое шире и длиннее контейнера.',
      },
    },
  },
  render: () => (
    <ScrollArea className="h-48 w-64 rounded-md border border-default-200 p-4" orientation="both">
      <div style={{ width: '600px' }}>
        {tags.slice(0, 30).map((tag) => (
          <div key={tag} className="text-sm text-default-700 whitespace-nowrap py-1">
            {tag} — длинное содержимое элемента
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}
