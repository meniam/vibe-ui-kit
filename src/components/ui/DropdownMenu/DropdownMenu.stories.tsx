import {
  ArchiveBoxIcon,
  ArrowRightEndOnRectangleIcon,
  BellIcon,
  Cog6ToothIcon,
  CreditCardIcon,
  CommandLineIcon,
  LifebuoyIcon,
  PlusIcon,
  UserIcon,
  UsersIcon,
} from '@heroicons/react/24/outline'
import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'

import { Button } from '../Button'

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './DropdownMenu'

const meta: Meta<typeof DropdownMenu> = {
  title: 'Components/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Контекстное меню на основе Radix UI DropdownMenu. Открывается по клику на триггер, поддерживает вложенные подменю, чекбоксы, radio-группы и горячие клавиши.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`DropdownMenu\` | корневой контейнер |
| \`DropdownMenuTrigger\` | элемент-триггер |
| \`DropdownMenuContent\` | панель меню (Default: \`align="start"\`, \`sideOffset=4\`) |
| \`DropdownMenuItem\` | пункт меню; \`variant: default | destructive\` |
| \`DropdownMenuCheckboxItem\` | пункт с чекбоксом |
| \`DropdownMenuRadioGroup\` + \`DropdownMenuRadioItem\` | группа radio-пунктов |
| \`DropdownMenuLabel\` | нередактируемый заголовок группы |
| \`DropdownMenuSeparator\` | горизонтальный разделитель |
| \`DropdownMenuShortcut\` | текст горячей клавиши (выравнивается вправо) |
| \`DropdownMenuSub\` + \`DropdownMenuSubTrigger\` + \`DropdownMenuSubContent\` | вложенное подменю |

Проп \`inset\` у Item/CheckboxItem/RadioItem/Label/SubTrigger добавляет отступ слева для выравнивания с пунктами, имеющими иконку.
        `,
      },
    },
  },
  argTypes: {
    open: {
      description: 'Управляемое состояние открытия меню.',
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
    modal: {
      description: 'Блокировать ли взаимодействие с фоном при открытом меню.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof DropdownMenu>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground — базовое меню',
  parameters: {
    docs: {
      description: {
        story:
          'Простое меню с иконками и деструктивным пунктом. `variant="destructive"` окрашивает пункт в красный и меняет hover-состояние.',
      },
    },
  },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" mode="outline">
          Открыть меню
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <UserIcon />
          Профиль
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Cog6ToothIcon />
          Настройки
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <ArrowRightEndOnRectangleIcon />
          Выйти
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

// ── Basic ─────────────────────────────────────────────────────────────────────

export const Basic: Story = {
  name: 'Groups — меню с группами',
  parameters: {
    docs: {
      description: {
        story:
          '`DropdownMenuGroup` + `DropdownMenuLabel` группируют пункты по смыслу. `DropdownMenuSeparator` визуально разделяет секции.',
      },
    },
  },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" mode="outline">
          Открыть меню
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Аккаунт</DropdownMenuLabel>
          <DropdownMenuItem>
            <UserIcon />
            Профиль
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCardIcon />
            Оплата
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Cog6ToothIcon />
            Настройки
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <ArrowRightEndOnRectangleIcon />
          Выйти
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

// ── Shortcuts ─────────────────────────────────────────────────────────────────

export const WithShortcuts: Story = {
  name: 'Shortcuts — горячие клавиши',
  parameters: {
    docs: {
      description: {
        story:
          '`DropdownMenuShortcut` отображает горячую клавишу справа от пункта. Только визуальный элемент — обработку нажатий нужно реализовать отдельно.',
      },
    },
  },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" mode="outline">
          С шорткатами
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
          <DropdownMenuItem>
            <UserIcon />
            Профиль
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCardIcon />
            Оплата
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Cog6ToothIcon />
            Настройки
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CommandLineIcon />
            Горячие клавиши
            <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <UsersIcon />
            Команда
          </DropdownMenuItem>
          <DropdownMenuItem>
            <PlusIcon />
            Новая команда
            <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LifebuoyIcon />
          Поддержка
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <ArrowRightEndOnRectangleIcon />
          Выйти
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

// ── Submenu ───────────────────────────────────────────────────────────────────

export const WithSubmenu: Story = {
  name: 'Submenu — вложенное подменю',
  parameters: {
    docs: {
      description: {
        story:
          '`DropdownMenuSub` + `DropdownMenuSubTrigger` + `DropdownMenuSubContent` создают вложенное подменю. Открывается при наведении на триггер с иконкой стрелки.',
      },
    },
  },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" mode="outline">
          С подменю
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>
          <UserIcon />
          Профиль
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <BellIcon />
            Уведомления
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Push</DropdownMenuItem>
            <DropdownMenuItem>SMS</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <ArrowRightEndOnRectangleIcon />
          Выйти
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

// ── Checkboxes ────────────────────────────────────────────────────────────────

function CheckboxMenuDemo() {
  const [showStatus, setShowStatus] = useState(true)
  const [showActivity, setShowActivity] = useState(false)
  const [showPanel, setShowPanel] = useState(true)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" mode="outline">
          С чекбоксами
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuLabel>Отображение</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={showStatus} onCheckedChange={setShowStatus}>
          Статус
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={showActivity} onCheckedChange={setShowActivity}>
          Активность
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={showPanel} onCheckedChange={setShowPanel}>
          Боковая панель
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export const WithCheckboxes: Story = {
  name: 'CheckboxItem — пункты с чекбоксами',
  parameters: {
    docs: {
      description: {
        story:
          '`DropdownMenuCheckboxItem` с управляемым состоянием `checked`. Используй для переключения видимости элементов UI или настроек отображения.',
      },
    },
  },
  render: () => <CheckboxMenuDemo />,
}

// ── Radio ─────────────────────────────────────────────────────────────────────

function RadioMenuDemo() {
  const [position, setPosition] = useState('bottom')

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" mode="outline">
          С радио
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuLabel>Позиция панели</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Сверху</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Справа</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Снизу</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Слева</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export const WithRadio: Story = {
  name: 'RadioItem — группа radio-пунктов',
  parameters: {
    docs: {
      description: {
        story:
          '`DropdownMenuRadioGroup` + `DropdownMenuRadioItem` — для выбора одного значения из нескольких. Текущее значение отмечается галочкой справа.',
      },
    },
  },
  render: () => <RadioMenuDemo />,
}

// ── Destructive ───────────────────────────────────────────────────────────────

export const Destructive: Story = {
  name: 'Variant — destructive',
  parameters: {
    docs: {
      description: {
        story:
          '`variant="destructive"` на `DropdownMenuItem` — красный текст и красный hover-фон. Используй для необратимых действий (удаление, сброс).',
      },
    },
  },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" mode="outline">
          Действия
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>
          <ArchiveBoxIcon />
          Архивировать
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <ArrowRightEndOnRectangleIcon />
          Удалить навсегда
          <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}
