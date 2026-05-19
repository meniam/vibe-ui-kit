import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import { Checkbox } from './Checkbox'

import { Label } from '@/components/ui/Label'

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Флажок на базе **Radix UI Checkbox** с поддержкой состояния \`indeterminate\`.

При \`checked="indeterminate"\` отображается иконка минуса вместо галочки — полезно для
«выбрать всё» в таблицах с частичным выбором. Поддерживает все пропы Radix \`Checkbox.Root\`, кроме \`asChild\`.

**variant** определяет цвет активного состояния, **size** — физический размер флажка.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра активного состояния флажка.',
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'primary' },
        type: { summary: 'CheckboxVariant' },
      },
    },
    size: {
      description: 'Физический размер флажка.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'CheckboxSize' },
      },
    },
    checked: {
      description:
        'Состояние флажка. `true` — отмечен, `false` — не отмечен, `"indeterminate"` — частично отмечен (иконка минуса).',
      control: 'select',
      options: [true, false, 'indeterminate'],
      table: {
        type: { summary: 'boolean | "indeterminate"' },
      },
    },
    disabled: {
      description: 'Отключает флажок.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    defaultChecked: {
      description: 'Начальное значение для неуправляемого режима.',
      control: 'boolean',
    },
    onCheckedChange: {
      description:
        'Колбэк при изменении состояния. Получает `true`, `false` или `"indeterminate"`.',
      control: false,
    },
  },
}

export default meta
type Story = StoryObj<typeof Checkbox>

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
  args: { variant: 'primary', size: 'md', defaultChecked: true },
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Пять цветовых палитр в отмеченном состоянии. `primary` — стандартный выбор, `danger` — для деструктивных подтверждений, `success` — для обозначения выполненных пунктов.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-4 p-4">
      {(['default', 'primary', 'success', 'warning', 'danger'] as const).map((v) => (
        <div key={v} className="flex flex-col items-center gap-1">
          <Checkbox variant={v} defaultChecked />
          <span className="text-xs text-default-500">{v}</span>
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
          'Пять размеров от `xs` (12px) до `xl` (28px). Иконка галочки масштабируется пропорционально.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-4 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex flex-col items-center gap-1">
          <Checkbox size={s} defaultChecked />
          <span className="text-xs text-default-400">{s}</span>
        </div>
      ))}
    </div>
  ),
}

// ── Indeterminate ─────────────────────────────────────────────────────────────

export const Indeterminate: Story = {
  name: 'State — indeterminate',
  parameters: {
    docs: {
      description: {
        story:
          '`checked="indeterminate"` показывает иконку минуса. Используй для «выбрать всё» при частичном выборе в таблицах.',
      },
    },
  },
  render: () => (
    <div className="flex gap-4 p-4">
      <Checkbox checked="indeterminate" />
      <Checkbox checked="indeterminate" variant="primary" />
      <Checkbox checked="indeterminate" variant="danger" />
    </div>
  ),
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story:
          'Три состояния при `disabled`: не отмечен, отмечен, indeterminate. Opacity снижается до 50%, взаимодействие заблокировано.',
      },
    },
  },
  render: () => (
    <div className="flex gap-4 p-4">
      <Checkbox disabled />
      <Checkbox disabled defaultChecked />
      <Checkbox disabled checked="indeterminate" />
    </div>
  ),
}

// ── With label ────────────────────────────────────────────────────────────────

export const WithLabel: Story = {
  name: 'With Label — с подписью',
  parameters: {
    docs: {
      description: {
        story:
          'Флажок с текстовой подписью через компонент `Label`. Связь через `id`/`htmlFor` обеспечивает корректную доступность.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex items-center gap-2">
        <Checkbox id="terms" defaultChecked />
        <Label htmlFor="terms">Принимаю условия использования</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="newsletter" variant="success" />
        <Label htmlFor="newsletter">Подписаться на рассылку</Label>
      </div>
    </div>
  ),
}
