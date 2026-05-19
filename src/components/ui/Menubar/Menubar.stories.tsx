import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import {
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarRoot,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from './Menubar'

const meta: Meta<typeof MenubarRoot> = {
  title: 'Components/Menubar',
  component: MenubarRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Горизонтальная строка меню в стиле desktop-приложений (на основе Radix UI Menubar). Поддерживает вложенные подменю, чекбоксы, радио-группы и горячие клавиши.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`MenubarRoot\` | корневой контейнер строки меню |
| \`MenubarMenu\` | группирует Trigger + Content одного пункта |
| \`MenubarTrigger\` | кнопка-заголовок пункта; открывает Content |
| \`MenubarContent\` | выпадающее содержимое; рендерится через Portal |
| \`MenubarItem\` | обычный пункт; variant: \`default\` | \`destructive\` |
| \`MenubarCheckboxItem\` | пункт с чекбоксом |
| \`MenubarRadioGroup\` + \`MenubarRadioItem\` | группа радио-пунктов |
| \`MenubarLabel\` | нередактируемый заголовок группы |
| \`MenubarSeparator\` | горизонтальный разделитель |
| \`MenubarShortcut\` | бейдж горячей клавиши, выравнивается вправо |
| \`MenubarSub\` + \`MenubarSubTrigger\` + \`MenubarSubContent\` | вложенное подменю |

**inset**: boolean — добавляет левый отступ для выравнивания с пунктами, у которых есть иконка/индикатор.
        `,
      },
    },
  },
  argTypes: {
    className: {
      description: 'Дополнительные CSS-классы для корневого контейнера.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof MenubarRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовое меню',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартная строка меню с пунктами «Файл», «Правка», «Вид». `MenubarShortcut` показывает горячую клавишу справа от пункта.',
      },
    },
  },
  render: () => (
    <MenubarRoot>
      <MenubarMenu>
        <MenubarTrigger>Файл</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Новый <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Открыть <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Сохранить <MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">Закрыть</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Правка</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Отменить <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Повторить <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Копировать <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Вставить <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Вид</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Масштаб</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>На весь экран</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </MenubarRoot>
  ),
}

// ── Checkbox ──────────────────────────────────────────────────────────────────

function CheckboxMenubarDemo() {
  const [showGrid, setShowGrid] = React.useState(true)
  const [showRulers, setShowRulers] = React.useState(false)

  return (
    <MenubarRoot>
      <MenubarMenu>
        <MenubarTrigger>Вид</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
            Показать сетку
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={showRulers} onCheckedChange={setShowRulers}>
            Показать линейки
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </MenubarRoot>
  )
}

export const WithCheckboxes: Story = {
  name: 'CheckboxItem — пункты с чекбоксом',
  parameters: {
    docs: {
      description: {
        story:
          '`MenubarCheckboxItem` — пункт с переключаемым состоянием. Индикатор (✓) появляется справа при `checked={true}`.',
      },
    },
  },
  render: () => <CheckboxMenubarDemo />,
}

// ── Submenu ───────────────────────────────────────────────────────────────────

export const WithSubmenu: Story = {
  name: 'SubMenu — вложенное подменю',
  parameters: {
    docs: {
      description: {
        story:
          '`MenubarSub` + `MenubarSubTrigger` + `MenubarSubContent` создают вложенное подменю. Используй `MenubarRadioGroup` для взаимоисключающих настроек.',
      },
    },
  },
  render: () => (
    <MenubarRoot>
      <MenubarMenu>
        <MenubarTrigger>Формат</MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>Шрифт</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarRadioGroup value="sans">
                <MenubarRadioItem value="sans">Sans-serif</MenubarRadioItem>
                <MenubarRadioItem value="serif">Serif</MenubarRadioItem>
                <MenubarRadioItem value="mono">Monospace</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>Жирный</MenubarItem>
          <MenubarItem>Курсив</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </MenubarRoot>
  ),
}

// ── Destructive ───────────────────────────────────────────────────────────────

export const WithDestructive: Story = {
  name: 'Variant — destructive',
  parameters: {
    docs: {
      description: {
        story:
          '`variant="destructive"` на `MenubarItem` окрашивает текст в `danger-600` и hover-фон в `danger-50`. Используй для необратимых действий.',
      },
    },
  },
  render: () => (
    <MenubarRoot>
      <MenubarMenu>
        <MenubarTrigger>Действия</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel>Управление файлом</MenubarLabel>
          <MenubarSeparator />
          <MenubarItem>Дублировать</MenubarItem>
          <MenubarItem>Экспортировать</MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">Удалить навсегда</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </MenubarRoot>
  ),
}
