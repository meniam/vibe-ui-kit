import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandRoot,
  CommandSeparator,
  CommandShortcut,
} from './Command'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof CommandRoot> = {
  title: 'Components/Command',
  component: CommandRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Палитра команд с поиском на базе **cmdk**. Используется как самостоятельный компонент или внутри диалога.

Составной API:

| Подкомпонент | Описание |
|---|---|
| \`CommandRoot\` | Корневой контейнер cmdk |
| \`CommandInput\` | Поле ввода с иконкой поиска |
| \`CommandList\` | Прокручиваемый список результатов (max-h 300px) |
| \`CommandEmpty\` | Сообщение при пустых результатах поиска |
| \`CommandGroup\` | Именованная группа элементов |
| \`CommandItem\` | Отдельный пункт списка |
| \`CommandSeparator\` | Горизонтальный разделитель между группами |
| \`CommandShortcut\` | Метка клавиатурного шортката (выравнивается вправо) |
| \`CommandDialog\` | Command внутри Dialog, управляется через \`open\` / \`onOpenChange\` |

Поиск работает нативно — cmdk автоматически фильтрует элементы по введённому тексту.
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof CommandRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — встроенная палитра',
  parameters: {
    docs: {
      description: {
        story:
          'Палитра команд без обёртки в диалог. Используй как inline-поиск или как часть выпадающих меню. Группы с заголовками, разделители и шортки.',
      },
    },
  },
  render: () => (
    <CommandRoot className="rounded-lg border border-default-200 shadow-sm w-80">
      <CommandInput placeholder="Поиск..." />
      <CommandList>
        <CommandEmpty>Ничего не найдено.</CommandEmpty>
        <CommandGroup heading="Предложения">
          <CommandItem>
            Календарь
            <CommandShortcut>⌘K</CommandShortcut>
          </CommandItem>
          <CommandItem>Поиск</CommandItem>
          <CommandItem>Настройки</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Аккаунт">
          <CommandItem>Профиль</CommandItem>
          <CommandItem>Выйти</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandRoot>
  ),
}

// ── In Dialog ─────────────────────────────────────────────────────────────────

function CommandDialogDemo() {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    document.addEventListener('keydown', handler)
    return () => {
      document.removeEventListener('keydown', handler)
    }
  }, [])

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true)
        }}
      >
        Открыть палитру <span className="ml-1 text-xs opacity-60">⌘K</span>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Введите команду..." />
        <CommandList>
          <CommandEmpty>Команда не найдена.</CommandEmpty>
          <CommandGroup heading="Быстрые действия">
            <CommandItem>Создать документ</CommandItem>
            <CommandItem>Открыть настройки</CommandItem>
            <CommandItem>Выйти</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}

export const InDialog: Story = {
  name: 'In Dialog — в диалоге (⌘K)',
  parameters: {
    docs: {
      description: {
        story:
          '`CommandDialog` оборачивает палитру в модальный диалог. Открывается кнопкой или сочетанием клавиш `⌘K` / `Ctrl+K`. Стандартный паттерн для глобального поиска и command palette.',
      },
    },
  },
  render: () => <CommandDialogDemo />,
}
