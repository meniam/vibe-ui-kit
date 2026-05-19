import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from './Collapsible'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof CollapsibleRoot> = {
  title: 'Components/Collapsible',
  component: CollapsibleRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Раскрывающийся блок на базе **Radix UI Collapsible**. Анимирует появление и скрытие контента через
\`slide-down\` / \`slide-up\`.

Составной API:

| Подкомпонент | Описание |
|---|---|
| \`CollapsibleRoot\` | Корневой контейнер, управляет состоянием \`open\`/\`closed\` |
| \`CollapsibleTrigger\` | Кнопка-переключатель (прямой ре-экспорт Radix Trigger) |
| \`CollapsibleContent\` | Анимированный контент: slide-down при открытии, slide-up при закрытии |

Поддерживает управляемый режим через пропы \`open\` / \`onOpenChange\` и неуправляемый (без пропсов).
        `,
      },
    },
  },
  argTypes: {
    open: {
      description:
        'Управляемое состояние открытия. Используй с `onOpenChange` для контролируемого режима.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    onOpenChange: {
      description: 'Колбэк при изменении состояния открытия.',
      control: false,
      table: {
        type: { summary: '(open: boolean) => void' },
      },
    },
    defaultOpen: {
      description: 'Начальное состояние для неуправляемого режима.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      description: 'Отключает переключение.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof CollapsibleRoot>

// ── Default (controlled) ──────────────────────────────────────────────────────

function CollapsibleDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <CollapsibleRoot open={open} onOpenChange={setOpen} className="w-72 space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Репозитории</h4>
        <CollapsibleTrigger asChild>
          <Button variant="default" mode="ghost" size="sm">
            {open ? 'Скрыть' : 'Показать'}
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border border-default-200 px-4 py-2 text-sm">
        @radix-ui/primitives
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border border-default-200 px-4 py-2 text-sm">
          @radix-ui/colors
        </div>
        <div className="rounded-md border border-default-200 px-4 py-2 text-sm">
          @stitches/react
        </div>
      </CollapsibleContent>
    </CollapsibleRoot>
  )
}

export const Default: Story = {
  name: 'Default — управляемый режим',
  parameters: {
    docs: {
      description: {
        story:
          'Управляемый Collapsible с состоянием через `open` / `onOpenChange`. Кнопка меняет текст в зависимости от текущего состояния.',
      },
    },
  },
  render: () => <CollapsibleDemo />,
}

// ── Uncontrolled ──────────────────────────────────────────────────────────────

export const Uncontrolled: Story = {
  name: 'Uncontrolled — неуправляемый режим',
  parameters: {
    docs: {
      description: {
        story:
          'Неуправляемый режим без явного состояния — Radix управляет открытием самостоятельно. Используй, когда внешний контроль не нужен.',
      },
    },
  },
  render: () => (
    <CollapsibleRoot className="w-72 space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Дополнительно</h4>
        <CollapsibleTrigger asChild>
          <Button variant="default" mode="ghost" size="sm">
            Переключить
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <p className="rounded-md border border-default-200 px-4 py-2 text-sm text-default-600">
          Скрытый контент появляется здесь.
        </p>
      </CollapsibleContent>
    </CollapsibleRoot>
  ),
}

// ── DefaultOpen ───────────────────────────────────────────────────────────────

export const DefaultOpen: Story = {
  name: 'DefaultOpen — открыт по умолчанию',
  parameters: {
    docs: {
      description: {
        story:
          '`defaultOpen={true}` открывает блок при первом рендере в неуправляемом режиме. Полезно для разворачиваемых секций, которые должны быть видны сразу.',
      },
    },
  },
  render: () => (
    <CollapsibleRoot defaultOpen className="w-72 space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Развёрнут сразу</h4>
        <CollapsibleTrigger asChild>
          <Button variant="default" mode="ghost" size="sm">
            Свернуть
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <p className="rounded-md border border-default-200 px-4 py-2 text-sm text-default-600">
          Этот контент виден сразу после загрузки страницы.
        </p>
      </CollapsibleContent>
    </CollapsibleRoot>
  ),
}
