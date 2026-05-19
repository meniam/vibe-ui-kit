import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import type { Meta, StoryObj } from '@storybook/react'

import { Input } from './Input'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Поле ввода текста с поддержкой иконок и floating label в стиле Material Design.

**variant** определяет цветовую рамку (семантические состояния поля), **mode** — поведение ширины, **size** — высоту и размер шрифта.

| variant | описание |
|---------|----------|
| \`default\` | нейтральная серая рамка |
| \`muted\` | светло-серый фон, приглушённый текст |
| \`info\` | синяя рамка — информационное состояние |
| \`success\` | зелёная рамка — успешная валидация |
| \`warning\` | жёлтая рамка — предупреждение |
| \`danger\` | красная рамка — ошибка валидации |

**startIcon / endIcon** — иконки внутри поля: при наличии автоматически добавляется wrapper и паддинги.

**material** — режим floating label: placeholder всплывает при фокусе. Требует \`placeholder\` и \`name\` (или \`id\`) для связки лейбла с input.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая рамка и focus-ring поля.',
      control: 'select',
      options: ['default', 'muted', 'info', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'InputVariant' },
      },
    },
    size: {
      description: 'Высота и размер шрифта: `xs` (h-8) → `xl` (h-12).',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'InputSize' },
      },
    },
    mode: {
      description:
        '`default` — 100% ширины, `inline` — авто-ширина с минимальным значением по `size`.',
      control: 'select',
      options: ['default', 'inline'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'InputMode' },
      },
    },
    disabled: {
      description: 'Отключает поле: серый фон, cursor-not-allowed, убирает focus-ring.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    readOnly: {
      description: 'Только чтение: светло-серый фон, cursor-default, убирает focus-ring.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    material: {
      description:
        'Режим floating label: placeholder всплывает при фокусе. Требует `placeholder` и `name`/`id`.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    startIcon: {
      description: 'Иконка слева внутри поля. Авто-масштабируется до 16×16px через `[data-icon]`.',
      control: false,
    },
    endIcon: {
      description: 'Иконка справа внутри поля. Используй для индикаторов статуса, кнопки очистки.',
      control: false,
    },
    placeholder: {
      description: 'Placeholder-текст. В режиме `material` используется как текст floating label.',
      control: 'text',
    },
    className: {
      description: 'Дополнительные CSS-классы для элемента `<input>`.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Input>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример. Используй Controls внизу для изменения variant, size, mode и других пропсов.',
      },
    },
  },
  args: { placeholder: 'Введите значение', size: 'md', variant: 'default' },
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета рамки',
  parameters: {
    docs: {
      description: {
        story:
          'Шесть семантических вариантов. `danger` — для ошибок валидации, `success` — для подтверждённых полей, `warning` — для предупреждений, `muted` — для неактивных полей только для чтения.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 max-w-sm">
      <Input placeholder="default" variant="default" />
      <Input placeholder="muted" variant="muted" />
      <Input placeholder="info" variant="info" />
      <Input placeholder="success" variant="success" />
      <Input placeholder="warning" variant="warning" />
      <Input placeholder="danger" variant="danger" />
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
          'Пять размеров: высота от `h-8` (xs) до `h-12` (xl). Синхронизируй с размером соседних кнопок и лейблов.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 max-w-sm">
      <Input placeholder="XSmall (xs)" size="xs" />
      <Input placeholder="Small (sm)" size="sm" />
      <Input placeholder="Medium (md)" size="md" />
      <Input placeholder="Large (lg)" size="lg" />
      <Input placeholder="XLarge (xl)" size="xl" />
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
          'При наличии иконок автоматически добавляется wrapper-div и паддинги. Иконки масштабируются до 16×16px. Комбинируй `startIcon` + `endIcon` для полей поиска с кнопкой очистки.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 max-w-sm">
      <Input placeholder="Поиск..." startIcon={<MagnifyingGlassIcon />} />
      <Input placeholder="Email" endIcon={<XMarkIcon />} />
      <Input
        placeholder="Поиск с очисткой"
        startIcon={<MagnifyingGlassIcon />}
        endIcon={<XMarkIcon />}
      />
      <Input placeholder="Иконка + danger" variant="danger" startIcon={<MagnifyingGlassIcon />} />
    </div>
  ),
}

// ── States ────────────────────────────────────────────────────────────────────

export const States: Story = {
  name: 'States — disabled / readOnly',
  parameters: {
    docs: {
      description: {
        story:
          '`disabled` — серый фон, cursor-not-allowed, opacity 60%. `readOnly` — светло-серый фон, cursor-default. Оба убирают focus-ring.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 max-w-sm">
      <Input placeholder="Обычное" />
      <Input placeholder="Disabled" disabled />
      <Input placeholder="ReadOnly" readOnly defaultValue="Только чтение" />
    </div>
  ),
}

// ── Inline mode ───────────────────────────────────────────────────────────────

export const InlineMode: Story = {
  name: 'Mode — inline',
  parameters: {
    docs: {
      description: {
        story:
          '`mode="inline"` делает поле авто-шириной с минимальным значением по `size`. Используй для встроенных полей в предложениях или таблицах.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-default-600">Показать</span>
      <Input mode="inline" size="sm" defaultValue="10" />
      <span className="text-sm text-default-600">записей</span>
    </div>
  ),
}

// ── Material label ────────────────────────────────────────────────────────────

export const MaterialLabel: Story = {
  name: 'Material — floating label',
  parameters: {
    docs: {
      description: {
        story:
          '`material` активирует floating label: placeholder располагается внутри поля как лейбл и всплывает при фокусе или вводе. Требует `placeholder` и `name` (или `id`).',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6 max-w-sm pt-4">
      <Input name="username" placeholder="Имя пользователя" material />
      <Input name="email" type="email" placeholder="Email" variant="info" material />
      <Input name="search" placeholder="Поиск" material startIcon={<MagnifyingGlassIcon />} />
      <Input name="disabled" placeholder="Disabled" material disabled />
    </div>
  ),
}

// ── Material + sizes ──────────────────────────────────────────────────────────

export const AllSizesWithMaterial: Story = {
  name: 'Material — all sizes',
  parameters: {
    docs: {
      description: {
        story:
          'Floating label корректно позиционируется для всех пяти размеров. Начальное положение лейбла рассчитывается через compound variants в `materialLabel`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6 max-w-sm pt-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Input
          key={size}
          name={`field-${size}`}
          placeholder={`Size ${size}`}
          size={size}
          material
        />
      ))}
    </div>
  ),
}
