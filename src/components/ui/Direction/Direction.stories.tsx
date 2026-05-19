import type { Meta, StoryObj } from '@storybook/react'

import { Direction } from './Direction'

const meta: Meta<typeof Direction> = {
  title: 'Components/Direction',
  component: Direction,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Обёртка для управления направлением текста (LTR / RTL).

Устанавливает HTML-атрибут \`dir\` на корневом \`<div>\`, что задаёт направление для всего вложенного содержимого — текста, иконок и layout-элементов. Полезно для локализации под RTL-языки (арабский, иврит, фарси и др.).

Компонент не добавляет собственных стилей — только атрибут \`dir\`. Flexbox и Grid автоматически меняют направление согласно значению \`dir\`.
        `,
      },
    },
  },
  argTypes: {
    dir: {
      description: 'Направление текста: `ltr` — слева направо, `rtl` — справа налево.',
      control: 'select',
      options: ['ltr', 'rtl'],
      table: {
        defaultValue: { summary: 'ltr' },
        type: { summary: "'ltr' | 'rtl'" },
      },
    },
    children: {
      description: 'Содержимое обёртки — любые элементы, которые должны наследовать направление.',
      control: false,
    },
    className: {
      description: 'Дополнительные CSS-классы для корневого `<div>`.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Direction>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'LTR vs RTL — сравнение',
  parameters: {
    docs: {
      description: {
        story:
          'Два контейнера рядом: `ltr` — стандартное направление для латиницы и кириллицы, `rtl` — для арабского и других RTL-языков. Обрати внимание на выравнивание текста.',
      },
    },
  },
  render: () => (
    <div className="flex gap-8">
      <div>
        <p className="text-xs text-default-500 mb-2">LTR</p>
        <Direction dir="ltr" className="rounded-md border border-default-200 p-4 w-48">
          <p className="text-sm">Текст слева направо</p>
          <p className="text-xs text-default-400">Left to right</p>
        </Direction>
      </div>
      <div>
        <p className="text-xs text-default-500 mb-2">RTL</p>
        <Direction dir="rtl" className="rounded-md border border-default-200 p-4 w-48">
          <p className="text-sm">نص من اليمين إلى اليسار</p>
          <p className="text-xs text-default-400">Right to left</p>
        </Direction>
      </div>
    </div>
  ),
}

// ── LTR ───────────────────────────────────────────────────────────────────────

export const LTR: Story = {
  name: 'dir="ltr" — слева направо',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартный режим для европейских языков. Текст выравнивается по левому краю, flex-элементы располагаются слева направо.',
      },
    },
  },
  render: () => (
    <Direction dir="ltr" className="rounded-md border border-default-200 p-4 max-w-xs">
      <p className="text-sm font-medium mb-1">Hello, World!</p>
      <p className="text-sm text-default-600">Привет, мир! Текст идёт слева направо.</p>
    </Direction>
  ),
}

// ── RTL ───────────────────────────────────────────────────────────────────────

export const RTL: Story = {
  name: 'dir="rtl" — справа налево',
  parameters: {
    docs: {
      description: {
        story:
          'Режим для RTL-языков. Используй для обёртки арабского, иврита или фарси контента. Все вложенные flex- и grid-контейнеры автоматически инвертируют направление.',
      },
    },
  },
  render: () => (
    <Direction dir="rtl" className="rounded-md border border-default-200 p-4 max-w-xs">
      <p className="text-sm font-medium mb-1">مرحبا بالعالم</p>
      <p className="text-sm text-default-600">هذا النص يسير من اليمين إلى اليسار.</p>
    </Direction>
  ),
}
