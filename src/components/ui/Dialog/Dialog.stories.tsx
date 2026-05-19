import type { Meta, StoryObj } from '@storybook/react'

import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from './Dialog'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof DialogRoot> = {
  title: 'Components/Dialog',
  component: DialogRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Модальное диалоговое окно на базе Radix UI Dialog. Рендерится через Portal поверх Overlay с анимацией fade+zoom.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`DialogRoot\` | корневой контейнер, управляет состоянием \`open\` |
| \`DialogTrigger\` | элемент, открывающий диалог |
| \`DialogContent\` | тело диалога; принимает \`size\` и \`showClose\` |
| \`DialogHeader\` | верхняя секция для заголовка и описания |
| \`DialogTitle\` | заголовок (обязателен для доступности) |
| \`DialogDescription\` | вспомогательное описание |
| \`DialogFooter\` | нижняя секция для кнопок действий |
| \`DialogClose\` | кнопка закрытия |

**size** определяет максимальную ширину контентной панели: \`sm\` → 384px, \`md\` → 512px, \`lg\` → 672px, \`xl\` → 896px, \`full\` → 95vw.
        `,
      },
    },
  },
  argTypes: {
    open: {
      description: 'Управляемое состояние открытия диалога.',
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
    defaultOpen: {
      description: 'Начальное состояние открытия (неуправляемый режим).',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    modal: {
      description: 'Режим модального окна — блокирует взаимодействие с фоном.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof DialogRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground — базовый диалог',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартный диалог с заголовком, описанием и кнопками действий. Нажми «Открыть диалог» чтобы увидеть его в работе.',
      },
    },
  },
  render: () => (
    <DialogRoot>
      <DialogTrigger asChild>
        <Button>Открыть диалог</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Редактирование профиля</DialogTitle>
          <DialogDescription>
            Внесите изменения в ваш профиль. Нажмите «Сохранить» когда закончите.
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm text-default-600">Содержимое диалога...</p>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="default" mode="outline">
              Отмена
            </Button>
          </DialogClose>
          <Button variant="primary">Сохранить</Button>
        </DialogFooter>
      </DialogContent>
    </DialogRoot>
  ),
}

// ── All Sizes ─────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Четыре стандартных размера диалога. Используй `sm` для подтверждений, `md` для форм, `lg`/`xl` для сложного контента.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(['sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <DialogRoot key={s}>
          <DialogTrigger asChild>
            <Button variant="default" mode="outline" size="sm">
              {s}
            </Button>
          </DialogTrigger>
          <DialogContent size={s}>
            <DialogHeader>
              <DialogTitle>Диалог {s}</DialogTitle>
              <DialogDescription>Размер: {s}</DialogDescription>
            </DialogHeader>
            <p className="text-sm text-default-600 py-4">Содержимое диалога размера {s}.</p>
          </DialogContent>
        </DialogRoot>
      ))}
    </div>
  ),
}

// ── Destructive ───────────────────────────────────────────────────────────────

export const Destructive: Story = {
  name: 'Pattern — деструктивное действие',
  parameters: {
    docs: {
      description: {
        story:
          'Паттерн подтверждения опасного действия: нейтральная кнопка «Отмена» + красная кнопка `danger` для подтверждения. Используй `size="sm"` для компактных диалогов.',
      },
    },
  },
  render: () => (
    <DialogRoot>
      <DialogTrigger asChild>
        <Button variant="danger" mode="outline">
          Удалить аккаунт
        </Button>
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Удалить аккаунт?</DialogTitle>
          <DialogDescription>
            Это действие нельзя отменить. Все данные будут удалены навсегда.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="default" mode="outline">
              Отмена
            </Button>
          </DialogClose>
          <Button variant="danger">Удалить навсегда</Button>
        </DialogFooter>
      </DialogContent>
    </DialogRoot>
  ),
}

// ── No close button ───────────────────────────────────────────────────────────

export const NoCloseButton: Story = {
  name: 'showClose — без кнопки ×',
  parameters: {
    docs: {
      description: {
        story:
          '`showClose={false}` скрывает системную кнопку-крест. Используй когда пользователь должен явно выбрать один из вариантов действия.',
      },
    },
  },
  render: () => (
    <DialogRoot>
      <DialogTrigger asChild>
        <Button variant="default" mode="outline">
          Открыть (без ×)
        </Button>
      </DialogTrigger>
      <DialogContent size="sm" showClose={false}>
        <DialogHeader>
          <DialogTitle>Выберите план</DialogTitle>
          <DialogDescription>Для продолжения необходимо выбрать тарифный план.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="default" mode="outline">
              Бесплатный
            </Button>
          </DialogClose>
          <Button variant="primary">Pro</Button>
        </DialogFooter>
      </DialogContent>
    </DialogRoot>
  ),
}
