import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import {
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuRoot,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from './ContextMenu'

const meta: Meta<typeof ContextMenuRoot> = {
  title: 'Components/ContextMenu',
  component: ContextMenuRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Контекстное меню на базе **Radix UI ContextMenu** — вызывается правой кнопкой мыши над триггером.

Составной API:

| Подкомпонент | Описание |
|---|---|
| \`ContextMenuRoot\` | Корневой контейнер |
| \`ContextMenuTrigger\` | Область, на которой срабатывает меню |
| \`ContextMenuContent\` | Панель меню (рендерится через Portal) |
| \`ContextMenuItem\` | Пункт меню; \`variant: default | destructive\` |
| \`ContextMenuCheckboxItem\` | Пункт-флажок с индикатором галочки |
| \`ContextMenuRadioGroup\` | Группа radio-пунктов |
| \`ContextMenuRadioItem\` | Radio-пункт с индикатором точки |
| \`ContextMenuSub\` | Подменю (Root) |
| \`ContextMenuSubTrigger\` | Триггер подменю |
| \`ContextMenuSubContent\` | Панель подменю |
| \`ContextMenuLabel\` | Нередактируемый заголовок группы |
| \`ContextMenuSeparator\` | Горизонтальный разделитель |
| \`ContextMenuShortcut\` | Метка шортката (выравнивается вправо) |
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof ContextMenuRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовое контекстное меню',
  parameters: {
    docs: {
      description: {
        story:
          'Нажми правой кнопкой мыши на пунктирную область. Меню содержит обычные пункты, подменю и деструктивный пункт `variant="destructive"`.',
      },
    },
  },
  render: () => (
    <ContextMenuRoot>
      <ContextMenuTrigger className="flex h-24 w-56 items-center justify-center rounded-md border border-dashed border-default-300 text-sm text-default-500 select-none">
        Нажмите правой кнопкой
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Действия</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuItem>
          Копировать <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Вставить <ContextMenuShortcut>⌘V</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuSub>
          <ContextMenuSubTrigger>Ещё</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Поделиться</ContextMenuItem>
            <ContextMenuItem>Добавить в закладки</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Удалить</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenuRoot>
  ),
}

// ── Checkbox items ────────────────────────────────────────────────────────────

function CheckboxMenuDemo() {
  const [showGrid, setShowGrid] = React.useState(true)
  const [showRulers, setShowRulers] = React.useState(false)

  return (
    <ContextMenuRoot>
      <ContextMenuTrigger className="flex h-24 w-56 items-center justify-center rounded-md border border-dashed border-default-300 text-sm text-default-500 select-none">
        Правой кнопкой (чекбоксы)
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Вид</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          Показать сетку
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem checked={showRulers} onCheckedChange={setShowRulers}>
          Показать линейки
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenuRoot>
  )
}

export const WithCheckboxItems: Story = {
  name: 'Checkbox Items — пункты с флажками',
  parameters: {
    docs: {
      description: {
        story:
          '`ContextMenuCheckboxItem` отображает флажок-индикатор. Удобно для переключения настроек отображения.',
      },
    },
  },
  render: () => <CheckboxMenuDemo />,
}

// ── Radio items ───────────────────────────────────────────────────────────────

function RadioMenuDemo() {
  const [theme, setTheme] = React.useState('system')

  return (
    <ContextMenuRoot>
      <ContextMenuTrigger className="flex h-24 w-56 items-center justify-center rounded-md border border-dashed border-default-300 text-sm text-default-500 select-none">
        Правой кнопкой (радио)
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Тема</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuRadioGroup value={theme} onValueChange={setTheme}>
          <ContextMenuRadioItem value="light">Светлая</ContextMenuRadioItem>
          <ContextMenuRadioItem value="dark">Тёмная</ContextMenuRadioItem>
          <ContextMenuRadioItem value="system">Системная</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenuRoot>
  )
}

export const WithRadioItems: Story = {
  name: 'Radio Items — взаимоисключающий выбор',
  parameters: {
    docs: {
      description: {
        story:
          '`ContextMenuRadioGroup` + `ContextMenuRadioItem` для взаимоисключающего выбора. Используй для переключения тем, режимов и других одиночных опций.',
      },
    },
  },
  render: () => <RadioMenuDemo />,
}
