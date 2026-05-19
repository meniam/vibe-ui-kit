import type { Meta, StoryObj } from '@storybook/react'

import { NativeSelect } from './NativeSelect'

const Options = () => (
  <>
    <option value="">Выберите вариант...</option>
    <option value="react">React</option>
    <option value="vue">Vue</option>
    <option value="angular">Angular</option>
    <option value="svelte">Svelte</option>
  </>
)

const meta: Meta<typeof NativeSelect> = {
  title: 'Components/NativeSelect',
  component: NativeSelect,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Нативный \`<select>\` с кастомной стрелкой-иконкой и поддержкой variant/size. Использует нативное поведение браузера — без зависимостей от popup-библиотек.

**variant** меняет цвет рамки и кольца фокуса. **size** управляет высотой и размером шрифта. Обёртка \`<div>\` необходима для позиционирования иконки-стрелки — её классы можно переопределить через \`wrapperClassName\`.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цвет рамки и кольца фокуса.',
      control: 'select',
      options: ['default', 'muted', 'info', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'NativeSelectVariant' },
      },
    },
    size: {
      description: 'Высота и размер шрифта поля выбора.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'NativeSelectSize' },
      },
    },
    disabled: {
      description: 'Отключает поле выбора, снижает opacity и ставит серый фон.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    wrapperClassName: {
      description: 'Дополнительные CSS-классы для внешнего `<div>` обёртки.',
      control: 'text',
    },
    className: {
      description: 'Дополнительные CSS-классы для нативного `<select>`.',
      control: 'text',
    },
    children: {
      description: 'Содержимое `<select>`: `<option>` и `<optgroup>` элементы.',
      control: false,
    },
  },
}

export default meta
type Story = StoryObj<typeof NativeSelect>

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
  args: { variant: 'default', size: 'md' },
  render: (args) => (
    <NativeSelect {...args} className="w-64">
      <Options />
    </NativeSelect>
  ),
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все состояния',
  parameters: {
    docs: {
      description: {
        story:
          'Шесть вариантов: `default` — нейтральный, `muted` — приглушённый с серым фоном, `info/success/warning/danger` — семантические состояния валидации.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-64">
      {(['default', 'muted', 'info', 'success', 'warning', 'danger'] as const).map((v) => (
        <NativeSelect key={v} variant={v}>
          <option value="">{v}</option>
          <Options />
        </NativeSelect>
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
          'Пять размеров: высота от `h-8` (xs) до `h-12` (xl). Иконка-стрелка масштабируется вместе с размером.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-64">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <NativeSelect key={s} size={s}>
          <option value="">size={s}</option>
          <Options />
        </NativeSelect>
      ))}
    </div>
  ),
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story: '`disabled` снижает opacity до 50%, устанавливает серый фон и `cursor-not-allowed`.',
      },
    },
  },
  render: () => (
    <NativeSelect disabled className="w-64">
      <option value="">Недоступно</option>
    </NativeSelect>
  ),
}
