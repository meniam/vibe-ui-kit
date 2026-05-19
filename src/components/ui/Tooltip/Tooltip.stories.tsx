import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../Button'

import { Tooltip, TooltipContent, TooltipProvider, TooltipRoot, TooltipTrigger } from './Tooltip'

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Всплывающая подсказка на основе Radix UI Tooltip.

**view** задаёт цветовое оформление панели подсказки. Доступны два API:

**1. Простой враппер \`Tooltip\`** — принимает \`content\` и \`children\`, собирает всё внутри:
\`\`\`tsx
<TooltipProvider>
  <Tooltip content="Подсказка" view="default" showArrow>
    <button>Наведи</button>
  </Tooltip>
</TooltipProvider>
\`\`\`

**2. Составной API** — для тонкой настройки:
- \`TooltipProvider\` — провайдер задержки (\`delayDuration=200\`); один раз в корне или группе
- \`TooltipRoot\` — корневой контейнер
- \`TooltipTrigger\` — элемент-якорь
- \`TooltipContent\` — панель подсказки; \`view\` определяет цвет; \`showArrow\` добавляет стрелку
        `,
      },
    },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <div className="flex items-center justify-center p-12">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
  argTypes: {
    view: {
      description: 'Цветовое оформление панели подсказки.',
      control: 'select',
      options: ['default', 'info', 'success', 'warning', 'danger', 'muted'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'TooltipView' },
      },
    },
    content: {
      description: 'Содержимое подсказки — текст или React-узел.',
      control: 'text',
      table: {
        type: { summary: 'React.ReactNode' },
      },
    },
    side: {
      description: 'Позиция подсказки относительно триггера.',
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      table: {
        defaultValue: { summary: 'top' },
        type: { summary: "'top' | 'right' | 'bottom' | 'left'" },
      },
    },
    align: {
      description: 'Выравнивание подсказки по оси, перпендикулярной `side`.',
      control: 'select',
      options: ['start', 'center', 'end'],
      table: {
        defaultValue: { summary: 'center' },
        type: { summary: "'start' | 'center' | 'end'" },
      },
    },
    showArrow: {
      description: 'Показывает стрелку, указывающую на триггер.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    sideOffset: {
      description: 'Отступ подсказки от триггера в пикселях.',
      control: 'number',
      table: {
        defaultValue: { summary: '8' },
        type: { summary: 'number' },
      },
    },
    delayDuration: {
      description: 'Задержка появления подсказки в миллисекундах.',
      control: 'number',
      table: {
        defaultValue: { summary: '200' },
        type: { summary: 'number' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример. Используй Controls внизу для изменения view, side, showArrow и других пропсов.',
      },
    },
  },
  args: {
    content: 'Подсказка',
    view: 'default',
    side: 'top',
    showArrow: false,
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Наведи на меня</Button>
    </Tooltip>
  ),
}

export const WithArrow: Story = {
  name: 'С стрелкой',
  parameters: {
    docs: {
      description: {
        story:
          '`showArrow={true}` добавляет стрелку одного цвета с панелью подсказки. Цвет стрелки соответствует `view`.',
      },
    },
  },
  args: {
    content: 'Подсказка со стрелкой',
    showArrow: true,
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Со стрелкой</Button>
    </Tooltip>
  ),
}

export const AllViews: Story = {
  name: 'Views — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Шесть цветовых вариантов: `default` — нейтральный тёмный, `info` — синий, `success` — зелёный, `warning` — жёлтый, `danger` — красный, `muted` — серый.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(['default', 'info', 'success', 'warning', 'danger', 'muted'] as const).map((view) => (
        <Tooltip key={view} content={`${view} tooltip`} view={view} showArrow>
          <Button variant="secondary" mode="outline" size="sm">
            {view}
          </Button>
        </Tooltip>
      ))}
    </div>
  ),
}

export const AllSides: Story = {
  name: 'Sides — все позиции',
  parameters: {
    docs: {
      description: {
        story:
          'Четыре позиции подсказки. Radix автоматически меняет позицию при нехватке места в viewport.',
      },
    },
  },
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip key={side} content={`Позиция: ${side}`} side={side} showArrow>
          <Button variant="secondary" mode="outline" size="sm">
            {side}
          </Button>
        </Tooltip>
      ))}
    </div>
  ),
}

export const ComposableAPI: Story = {
  name: 'Composable API — составной вариант',
  parameters: {
    docs: {
      description: {
        story:
          'Составной API через `TooltipRoot`, `TooltipTrigger`, `TooltipContent` — для сложного HTML-содержимого внутри подсказки.',
      },
    },
  },
  render: () => (
    <TooltipRoot>
      <TooltipTrigger asChild>
        <Button variant="info" mode="outline">
          Составной API
        </Button>
      </TooltipTrigger>
      <TooltipContent view="info" showArrow>
        <strong>HTML-контент</strong>
        <br />
        Составной вариант для сложных случаев
      </TooltipContent>
    </TooltipRoot>
  ),
}

export const OnDisabledButton: Story = {
  name: 'На disabled-элементе',
  parameters: {
    docs: {
      description: {
        story:
          'Для показа тултипа над disabled-кнопкой оберни её в `<span tabIndex={0}>` — иначе hover-события не пройдут.',
      },
    },
  },
  render: () => (
    <Tooltip content="Кнопка недоступна" view="muted">
      <span tabIndex={0}>
        <Button disabled>Недоступна</Button>
      </span>
    </Tooltip>
  ),
}
