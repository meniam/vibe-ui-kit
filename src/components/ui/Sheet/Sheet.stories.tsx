import type { Meta, StoryObj } from '@storybook/react'

import {
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetRoot,
  SheetTitle,
  SheetTrigger,
} from './Sheet'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof SheetRoot> = {
  title: 'Components/Sheet',
  component: SheetRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Боковая панель (drawer) на основе Radix UI Dialog. Выдвигается с любой стороны экрана с анимацией.

Составной API:

| компонент | описание |
|-----------|----------|
| \`SheetRoot\` | корневой контейнер (Radix Dialog.Root) |
| \`SheetTrigger\` | кнопка-открывалка; поддерживает \`asChild\` |
| \`SheetContent\` | панель; управляет стороной появления через \`side\`; \`showClose=true\` добавляет крестик |
| \`SheetHeader\` | верхняя секция для заголовка и описания |
| \`SheetFooter\` | нижняя секция для кнопок действий |
| \`SheetTitle\` | семантический заголовок (\`<h2>\` для скринридеров) |
| \`SheetDescription\` | подзаголовок / описание |
| \`SheetClose\` | программная кнопка закрытия |

\`SheetContent\` поддерживает \`side\`: \`right\` (по умолчанию), \`left\`, \`top\`, \`bottom\`.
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
      description: 'Колбэк при изменении состояния открытия.',
      control: false,
      table: {
        type: { summary: '(open: boolean) => void' },
      },
    },
    modal: {
      description: 'Блокирует взаимодействие с остальной страницей при открытой панели.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof SheetRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовый пример',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартная правая панель с заголовком, содержимым и футером с кнопками. Используй для форм редактирования, настроек и детального просмотра записи.',
      },
    },
  },
  render: () => (
    <SheetRoot>
      <SheetTrigger asChild>
        <Button>Открыть панель</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Настройки</SheetTitle>
          <SheetDescription>Измените параметры вашего профиля.</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto py-4 px-6">
          <p className="text-sm text-default-600">Содержимое боковой панели...</p>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="default" mode="outline">
              Отмена
            </Button>
          </SheetClose>
          <Button variant="primary">Сохранить</Button>
        </SheetFooter>
      </SheetContent>
    </SheetRoot>
  ),
}

// ── All Sides ─────────────────────────────────────────────────────────────────

export const AllSides: Story = {
  name: 'All Sides — все стороны',
  parameters: {
    docs: {
      description: {
        story:
          'Sheet может выдвигаться с любой из четырёх сторон: \`right\` — основной паттерн для форм, \`left\` — для навигации, \`bottom\` — для мобильных, \`top\` — для уведомлений.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(['left', 'right', 'top', 'bottom'] as const).map((side) => (
        <SheetRoot key={side}>
          <SheetTrigger asChild>
            <Button variant="default" mode="outline" size="sm">
              {side}
            </Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Панель ({side})</SheetTitle>
            </SheetHeader>
            <div className="p-6">
              <p className="text-sm text-default-600">Контент из {side}.</p>
            </div>
          </SheetContent>
        </SheetRoot>
      ))}
    </div>
  ),
}
