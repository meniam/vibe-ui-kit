import type { Meta, StoryObj } from '@storybook/react'

import { Switch } from './Switch'

import { Label } from '@/components/ui/Label'

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Переключатель вкл/выкл на основе Radix UI Switch.

**variant** задаёт цвет фона в активном состоянии (\`data-[state=checked]\`). **size** управляет физическим размером переключателя.

Поддерживает два режима:
- **Управляемый**: \`checked\` + \`onCheckedChange\`
- **Неуправляемый**: \`defaultChecked\`

Для доступности всегда связывай с \`<Label>\` через \`id\`/\`htmlFor\`.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цвет фона переключателя в активном состоянии.',
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'primary' },
        type: { summary: 'SwitchVariant' },
      },
    },
    size: {
      description: 'Размер переключателя.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'SwitchSize' },
      },
    },
    checked: {
      description: 'Управляемое состояние (вкл/выкл). Используй вместе с `onCheckedChange`.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    defaultChecked: {
      description: 'Начальное состояние в неуправляемом режиме.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      description: 'Отключает переключатель — cursor-not-allowed, opacity 50%.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Switch>

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример. Используй Controls внизу для изменения variant, size и состояния.',
      },
    },
  },
  args: { variant: 'primary', size: 'md', defaultChecked: true },
}

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Пять цветовых вариантов в активном состоянии. `primary` — для общих настроек, `danger` — для критических опций, `success` — для подтверждения.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-4 p-4">
      {(['default', 'primary', 'success', 'warning', 'danger'] as const).map((v) => (
        <div key={v} className="flex flex-col items-center gap-1">
          <Switch variant={v} defaultChecked />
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
          'Пять размеров переключателя. `xs`/`sm` — для компактных форм и таблиц, `lg`/`xl` — для touch-интерфейсов.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-4 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex flex-col items-center gap-1">
          <Switch size={s} defaultChecked />
          <span className="text-xs text-default-400">{s}</span>
        </div>
      ))}
    </div>
  ),
}

export const WithLabel: Story = {
  name: 'С Label — связка переключатель + подпись',
  parameters: {
    docs: {
      description: {
        story:
          'Всегда связывай Switch с Label через `id`/`htmlFor` — это обеспечивает доступность и расширяет зону клика.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex items-center gap-2">
        <Switch id="notif" defaultChecked />
        <Label htmlFor="notif">Уведомления</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="dark" variant="default" />
        <Label htmlFor="dark">Тёмная тема</Label>
      </div>
    </div>
  ),
}

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story: 'Отключённые переключатели: выкл и вкл. Opacity 50%, cursor-not-allowed.',
      },
    },
  },
  render: () => (
    <div className="flex gap-4 p-4">
      <Switch disabled />
      <Switch disabled defaultChecked />
    </div>
  ),
}
