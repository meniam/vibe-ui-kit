import type { Meta, StoryObj } from '@storybook/react'

import {
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerRoot,
  DrawerTitle,
  DrawerTrigger,
} from './Drawer'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof DrawerRoot> = {
  title: 'Components/Drawer',
  component: DrawerRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Выдвижная панель снизу экрана на основе [vaul](https://vaul.emilkowal.ski/). Поддерживает жест перетаскивания для закрытия.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`DrawerRoot\` | корневой контейнер, управляет состоянием открытия |
| \`DrawerTrigger\` | элемент-триггер |
| \`DrawerContent\` | тело панели; принимает \`showHandle\` (индикатор перетаскивания) |
| \`DrawerHeader\` | шапка с отступами |
| \`DrawerFooter\` | подвал для кнопок действий |
| \`DrawerTitle\` | заголовок (доступный) |
| \`DrawerDescription\` | описание (доступное) |
| \`DrawerClose\` | кнопка закрытия |
| \`DrawerNestedRoot\` | вложенный Drawer |

**showHandle** (Default: \`true\`) — показывать ли визуальный индикатор перетаскивания в верхней части панели.
        `,
      },
    },
  },
  argTypes: {
    open: {
      description: 'Управляемое состояние открытия Drawer.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    onOpenChange: {
      description: 'Колбэк изменения состояния открытия.',
      control: false,
      table: {
        type: { summary: '(open: boolean) => void' },
      },
    },
    shouldScaleBackground: {
      description: 'Масштабировать фоновый контент при открытии панели (эффект vaul).',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof DrawerRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground — базовый Drawer',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартный Drawer с заголовком, контентом и кнопками. Нажми «Открыть Drawer» — панель выдвинется снизу. Можно закрыть свайпом вниз или кнопкой «Отмена».',
      },
    },
  },
  render: () => (
    <DrawerRoot>
      <DrawerTrigger asChild>
        <Button>Открыть Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Настройки</DrawerTitle>
          <DrawerDescription>Управляйте параметрами вашего аккаунта.</DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto p-6">
          <p className="text-sm text-default-600">Содержимое drawer...</p>
        </div>
        <DrawerFooter>
          <Button variant="primary">Сохранить</Button>
          <DrawerClose asChild>
            <Button variant="default" mode="outline">
              Отмена
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </DrawerRoot>
  ),
}

// ── No handle ─────────────────────────────────────────────────────────────────

export const NoHandle: Story = {
  name: 'showHandle — без индикатора',
  parameters: {
    docs: {
      description: {
        story:
          '`showHandle={false}` скрывает полоску-индикатор перетаскивания. Используй когда Drawer управляется только кнопками, без жестов.',
      },
    },
  },
  render: () => (
    <DrawerRoot>
      <DrawerTrigger asChild>
        <Button variant="default" mode="outline">
          Без handle
        </Button>
      </DrawerTrigger>
      <DrawerContent showHandle={false}>
        <DrawerHeader>
          <DrawerTitle>Без индикатора</DrawerTitle>
          <DrawerDescription>Полоска перетаскивания скрыта.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="default" mode="outline">
              Закрыть
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </DrawerRoot>
  ),
}

// ── Long content ──────────────────────────────────────────────────────────────

export const LongContent: Story = {
  name: 'Pattern — скроллируемый контент',
  parameters: {
    docs: {
      description: {
        story:
          'Drawer с большим объёмом контента. Контентная область прокручивается независимо от шапки и подвала — используй `flex-1 overflow-y-auto` для этого эффекта.',
      },
    },
  },
  render: () => (
    <DrawerRoot>
      <DrawerTrigger asChild>
        <Button variant="default" mode="outline">
          Много контента
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Условия использования</DrawerTitle>
          <DrawerDescription>Прочитайте условия перед принятием.</DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-64">
          {Array.from({ length: 8 }, (_, i) => (
            <p key={i} className="text-sm text-default-600">
              Пункт {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua.
            </p>
          ))}
        </div>
        <DrawerFooter>
          <Button variant="primary">Принять</Button>
          <DrawerClose asChild>
            <Button variant="default" mode="outline">
              Отклонить
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </DrawerRoot>
  ),
}
