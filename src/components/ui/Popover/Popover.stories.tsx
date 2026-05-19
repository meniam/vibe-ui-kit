import type { Meta, StoryObj } from '@storybook/react'

import { PopoverContent, PopoverRoot, PopoverTrigger } from './Popover'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof PopoverRoot> = {
  title: 'Components/Popover',
  component: PopoverRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Всплывающая панель с произвольным содержимым (на основе Radix UI Popover).

Составной API — каждая часть импортируется отдельно:

| компонент | описание |
|-----------|----------|
| \`PopoverRoot\` | корневой контейнер, управляет состоянием открыт/закрыт |
| \`PopoverTrigger\` | элемент-триггер; поддерживает \`asChild\` для рендера через кастомный элемент |
| \`PopoverContent\` | панель содержимого; рендерится через Portal вне DOM-дерева |
| \`PopoverClose\` | кнопка закрытия внутри панели |
| \`PopoverAnchor\` | явный якорь позиционирования (альтернатива Trigger) |

\`PopoverContent\` принимает \`align\` (default: \`center\`) и \`sideOffset\` (default: \`4\`) для управления позицией относительно триггера.
        `,
      },
    },
  },
  argTypes: {
    open: {
      description: 'Управляемое состояние открытия (контролируемый режим).',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    defaultOpen: {
      description: 'Начальное состояние открытия (неконтролируемый режим).',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    onOpenChange: {
      description: 'Колбэк, вызываемый при изменении состояния открытия.',
      control: false,
      table: {
        type: { summary: '(open: boolean) => void' },
      },
    },
    modal: {
      description: 'Режим модального поповера — блокирует взаимодействие с остальной страницей.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="flex items-center justify-center p-12">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof PopoverRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовый пример',
  parameters: {
    docs: {
      description: {
        story:
          'Базовое использование Popover: триггер-кнопка и панель с заголовком и текстом. Используй для подсказок и небольших информационных блоков.',
      },
    },
  },
  render: () => (
    <PopoverRoot>
      <PopoverTrigger asChild>
        <Button variant="default" mode="outline">
          Открыть
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="space-y-2">
          <h4 className="font-semibold text-sm text-default-900">Настройки</h4>
          <p className="text-xs text-default-500">Измените параметры отображения.</p>
        </div>
      </PopoverContent>
    </PopoverRoot>
  ),
}

// ── With Form ─────────────────────────────────────────────────────────────────

export const WithForm: Story = {
  name: 'С формой — фильтры',
  parameters: {
    docs: {
      description: {
        story:
          'Popover с формой внутри — распространённый паттерн для фильтров и быстрых настроек. Панель расширяется до \`w-80\` для удобного размещения контента.',
      },
    },
  },
  render: () => (
    <PopoverRoot>
      <PopoverTrigger asChild>
        <Button>Фильтры</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Параметры фильтрации</h4>
          <div className="space-y-1">
            <label className="text-xs text-default-500">Категория</label>
            <input
              className="w-full h-8 px-2 text-sm border border-default-200 rounded-md"
              placeholder="Все категории"
            />
          </div>
          <Button size="sm" className="w-full">
            Применить
          </Button>
        </div>
      </PopoverContent>
    </PopoverRoot>
  ),
}
