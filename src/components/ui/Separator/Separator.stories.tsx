import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import { Separator } from './Separator'

const meta: Meta<typeof Separator> = {
  title: 'Components/Separator',
  component: Separator,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Горизонтальный или вертикальный визуальный разделитель.

- Горизонтальный (\`orientation="horizontal"\`) рендерится как \`<hr>\`.
- Вертикальный (\`orientation="vertical"\`) рендерится как \`<div>\`.
- При \`decorative=true\` (по умолчанию) устанавливается \`role="none"\` — элемент невидим для скринридеров.
- При \`decorative=false\` добавляется \`role="separator"\` и \`aria-orientation\` для доступности.
        `,
      },
    },
  },
  argTypes: {
    orientation: {
      description: 'Направление разделителя: горизонтальное или вертикальное.',
      control: 'select',
      options: ['horizontal', 'vertical'],
      table: {
        defaultValue: { summary: 'horizontal' },
        type: { summary: "'horizontal' | 'vertical'" },
      },
    },
    decorative: {
      description:
        'Декоративный режим: \`true\` — скрыт от скринридеров (\`role="none"\`), \`false\` — семантический (\`role="separator"\`).',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для разделителя (например, отступы через \`my-3\`).',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Separator>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Интерактивный пример. Переключай \`orientation\` и \`decorative\` через Controls.',
      },
    },
  },
  args: { orientation: 'horizontal' },
  render: (args) => (
    <div className="w-64 p-4">
      <p className="text-sm text-default-700">Раздел выше</p>
      <Separator {...args} className="my-3" />
      <p className="text-sm text-default-700">Раздел ниже</p>
    </div>
  ),
}

// ── Horizontal ────────────────────────────────────────────────────────────────

export const Horizontal: Story = {
  name: 'Horizontal — горизонтальный',
  parameters: {
    docs: {
      description: {
        story:
          'Горизонтальный разделитель разбивает вертикальные списки на логические секции. Используй между группами настроек, пунктами меню, блоками контента.',
      },
    },
  },
  render: () => (
    <div className="flex w-64 flex-col gap-2 p-4">
      <div className="text-sm font-medium">Настройки профиля</div>
      <Separator />
      <div className="text-sm text-default-500">Изменить имя и фото</div>
      <Separator />
      <div className="text-sm text-default-500">Сменить пароль</div>
    </div>
  ),
}

// ── Vertical ──────────────────────────────────────────────────────────────────

export const Vertical: Story = {
  name: 'Vertical — вертикальный',
  parameters: {
    docs: {
      description: {
        story:
          'Вертикальный разделитель используй в горизонтальных навбарах, хлебных крошках, тулбарах и строках с несколькими действиями.',
      },
    },
  },
  render: () => (
    <div className="flex h-8 items-center gap-3 p-4">
      <span className="text-sm text-default-700">Главная</span>
      <Separator orientation="vertical" />
      <span className="text-sm text-default-700">Продукты</span>
      <Separator orientation="vertical" />
      <span className="text-sm text-default-700">Контакты</span>
    </div>
  ),
}

// ── In List ───────────────────────────────────────────────────────────────────

export const InList: Story = {
  name: 'В списке — контекстное меню',
  parameters: {
    docs: {
      description: {
        story:
          'Разделитель внутри выпадающего меню или списка действий. Добавляй между логическими группами пунктов, чтобы улучшить визуальную иерархию.',
      },
    },
  },
  render: () => (
    <ul className="w-48 rounded-md border border-default-200 p-1 text-sm">
      {['Копировать', 'Вставить', 'Вырезать'].map((item, i) => (
        <React.Fragment key={item}>
          {i > 0 && <Separator className="my-1" />}
          <li className="rounded px-2 py-1.5 text-default-700 hover:bg-default-100 cursor-pointer">
            {item}
          </li>
        </React.Fragment>
      ))}
    </ul>
  ),
}
