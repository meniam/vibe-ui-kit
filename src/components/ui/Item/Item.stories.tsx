import type { Meta, StoryObj } from '@storybook/react'

import { Item } from './Item'

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z"
      clipRule="evenodd"
    />
  </svg>
)

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clipRule="evenodd"
    />
  </svg>
)

const meta: Meta<typeof Item> = {
  title: 'Components/Item',
  component: Item,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Строка-элемент для списков, меню и навигационных панелей. Поддерживает иконки, текстовую метку с описанием и состояния selected/disabled.

**variant** определяет цвет hover-подсветки и выбранного состояния. **selected** активирует фоновый цвет по variant.

| prop | описание |
|------|----------|
| \`label\` | основной текст строки (truncate) |
| \`description\` | вторичный текст под label (text-xs) |
| \`startIcon\` | иконка слева, авто-размер через \`[data-icon]\` |
| \`endIcon\` | иконка справа, выравнивается по \`ml-auto\` |
| \`selected\` | активное/выбранное состояние |
| \`disabled\` | добавляет \`aria-disabled\` и визуальное затухание |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра hover-подсветки и выбранного состояния.',
      control: 'select',
      options: [
        'default',
        'primary',
        'secondary',
        'success',
        'warning',
        'danger',
        'info',
        'light',
        'dark',
        'muted',
      ],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'ItemVariant' },
      },
    },
    size: {
      description: 'Размер строки: управляет padding, gap и высотой.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'ItemSize' },
      },
    },
    selected: {
      description:
        'Активное/выбранное состояние. Закрашивает фон по variant и делает текст полужирным.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      description: 'Отключённое состояние. Устанавливает `aria-disabled="true"` и снижает opacity.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    label: {
      description: 'Основной текст строки. Усекается с `truncate` при переполнении.',
      control: 'text',
    },
    description: {
      description: 'Вторичный текст под label. Отображается в `text-xs text-default-400`.',
      control: 'text',
    },
    startIcon: {
      description: 'Иконка перед текстом. Авто-масштабируется через `[data-icon]` до 16×16.',
      control: false,
    },
    endIcon: {
      description: 'Иконка после текста. Выравнивается по `ml-auto`.',
      control: false,
    },
    children: {
      description: 'Произвольный контент в центральной колонке (рядом с label/description).',
      control: false,
    },
    className: {
      description: 'Дополнительные CSS-классы.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Item>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Интерактивный пример. Используй Controls внизу для изменения пропсов.',
      },
    },
  },
  args: { label: 'Элемент списка', variant: 'default', size: 'md' },
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Десять цветовых палитр. Hover-цвет и выбранный фон берутся из соответствующего variant.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-0.5 w-56">
      {(
        [
          'default',
          'primary',
          'secondary',
          'success',
          'warning',
          'danger',
          'info',
          'light',
          'dark',
          'muted',
        ] as const
      ).map((v) => (
        <Item key={v} variant={v} label={v} />
      ))}
    </div>
  ),
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров от `xs` (min-h-6) до `xl` (min-h-10). Размер влияет на padding, gap и высоту строки.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-0.5 w-56">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Item key={s} size={s} label={`Размер ${s}`} />
      ))}
    </div>
  ),
}

// ── Selected ──────────────────────────────────────────────────────────────────

export const Selected: Story = {
  name: 'State — selected',
  parameters: {
    docs: {
      description: {
        story:
          '`selected={true}` применяет compound variant: фоновый цвет по palette и `font-medium`. Используй для активного пункта меню или навигации.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-0.5 w-56">
      <Item label="Не выбран" />
      <Item label="Выбран" selected />
      <Item label="Выбран (primary)" variant="primary" selected />
      <Item label="Выбран (danger)" variant="danger" selected />
    </div>
  ),
}

// ── Description ───────────────────────────────────────────────────────────────

export const WithDescription: Story = {
  name: 'Description — двухстрочный элемент',
  parameters: {
    docs: {
      description: {
        story:
          'Prop `description` добавляет вторичный текст под основной меткой. Используй для настроек, профилей или расширенных меню.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-0.5 w-64">
      <Item label="Настройки" description="Управление аккаунтом и предпочтениями" />
      <Item label="Уведомления" description="Настройка уведомлений" variant="primary" selected />
      <Item label="Безопасность" description="Пароли и двухфакторная аутентификация" />
    </div>
  ),
}

// ── Icons ─────────────────────────────────────────────────────────────────────

export const WithIcons: Story = {
  name: 'Icons — startIcon / endIcon',
  parameters: {
    docs: {
      description: {
        story:
          '`startIcon` отображается слева через `[data-icon]`, `endIcon` — справа с `ml-auto`. Иконки авто-масштабируются до 16×16.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-0.5 w-56">
      <Item label="Избранное" startIcon={<StarIcon />} />
      <Item label="Продолжить" endIcon={<ChevronRightIcon />} />
      <Item
        label="Полный элемент"
        description="С иконкой и стрелкой"
        startIcon={<StarIcon />}
        endIcon={<ChevronRightIcon />}
        variant="primary"
        selected
      />
    </div>
  ),
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story:
          '`disabled` устанавливает `aria-disabled="true"` и снижает opacity. Элемент остаётся в DOM, но визуально недоступен.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-0.5 w-56">
      <Item label="Активный" />
      <Item label="Отключён" disabled />
      <Item label="Выбран и отключён" selected disabled />
    </div>
  ),
}
