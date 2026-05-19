import type { Meta, StoryObj } from '@storybook/react'

import { Kbd } from './Kbd'

const meta: Meta<typeof Kbd> = {
  title: 'Components/Kbd',
  component: Kbd,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Визуальное обозначение клавиши клавиатуры или горячей клавиши. Рендерится как нативный элемент \`<kbd>\` с моноширинным шрифтом, рамкой и имитацией рельефа клавиши.

Используй \`Kbd\` внутри текста инструкций, тултипов и справочных разделов. Для комбинации клавиш — несколько \`Kbd\` через \`+\`.
        `,
      },
    },
  },
  argTypes: {
    size: {
      description: 'Размер компонента: управляет высотой, шириной и размером шрифта.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'sm' },
        type: { summary: 'KbdSize' },
      },
    },
    children: {
      description: 'Текст клавиши: символ, имя или комбинация (например, `⌘K`, `Ctrl`, `Esc`).',
      control: 'text',
    },
    className: {
      description: 'Дополнительные CSS-классы.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Kbd>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Интерактивный пример. Используй Controls внизу для изменения пропсов.',
      },
    },
  },
  args: { size: 'sm', children: '⌘K' },
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров: от `xs` (h-4) до `xl` (h-8). По умолчанию `sm` — оптимален для инлайн-текста.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-3 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex flex-col items-center gap-1">
          <Kbd size={s}>⌘K</Kbd>
          <span className="text-xs text-default-400">{s}</span>
        </div>
      ))}
    </div>
  ),
}

// ── Key combo ─────────────────────────────────────────────────────────────────

export const KeyCombo: Story = {
  name: 'Комбинация клавиш',
  parameters: {
    docs: {
      description: {
        story:
          'Для комбинаций — несколько `Kbd` через разделитель `+`. Используй в тултипах и разделах горячих клавиш.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-1 p-4">
      <Kbd>Ctrl</Kbd>
      <span className="text-default-400 text-xs">+</span>
      <Kbd>Shift</Kbd>
      <span className="text-default-400 text-xs">+</span>
      <Kbd>K</Kbd>
    </div>
  ),
}

// ── In text ───────────────────────────────────────────────────────────────────

export const InText: Story = {
  name: 'Инлайн — внутри текста',
  parameters: {
    docs: {
      description: {
        story:
          '`Kbd` встраивается в текст инструкций благодаря `inline-flex` и моноширинному шрифту. Размер `sm` хорошо сочетается с `text-sm`.',
      },
    },
  },
  render: () => (
    <p className="text-sm text-default-700 p-4">
      Нажмите <Kbd>⌘</Kbd> + <Kbd>K</Kbd> чтобы открыть поиск, или <Kbd>Esc</Kbd> чтобы закрыть.
    </p>
  ),
}
