import type { Meta, StoryObj } from '@storybook/react'

import { Textarea } from './Textarea'

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Многострочное текстовое поле.

**variant** задаёт цветовое оформление рамки и фона (состояния валидации). **size** управляет размером шрифта и padding. **resize** контролирует, можно ли изменять размер поля.

Поддерживает read-only (светлый фон \`bg-default-50\`) и disabled (opacity 50%, cursor-not-allowed).

Нативный HTML-атрибут \`size\` переопределён через \`Omit\` — используй одноимённый prop из VariantProps.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description:
        'Цветовое оформление поля (рамка и фон). Используй для индикации состояния валидации.',
      control: 'select',
      options: ['default', 'muted', 'info', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'TextareaVariant' },
      },
    },
    size: {
      description: 'Размер шрифта и внутренние отступы поля.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'TextareaSize' },
      },
    },
    resize: {
      description: 'Режим изменения размера поля пользователем.',
      control: 'select',
      options: ['none', 'vertical', 'horizontal', 'both'],
      table: {
        defaultValue: { summary: 'vertical' },
        type: { summary: 'TextareaResize' },
      },
    },
    placeholder: {
      description: 'Текст-подсказка внутри пустого поля.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    disabled: {
      description: 'Отключает поле — opacity 50%, cursor-not-allowed.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    readOnly: {
      description: 'Поле только для чтения — светлый фон, редактирование недоступно.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    rows: {
      description: 'Начальное число строк (высота поля).',
      control: 'number',
      table: {
        type: { summary: 'number' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример. Используй Controls внизу для изменения variant, size, resize и других пропсов.',
      },
    },
  },
  args: { variant: 'default', size: 'md', placeholder: 'Введите текст...', resize: 'vertical' },
}

export const AllVariants: Story = {
  name: 'Variants — состояния валидации',
  parameters: {
    docs: {
      description: {
        story:
          'Шесть вариантов для разных состояний: `default` — стандартное, `muted` — вторичное, `info` — информационное, `success`/`warning`/`danger` — результаты валидации.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-80">
      {(['default', 'muted', 'info', 'success', 'warning', 'danger'] as const).map((v) => (
        <Textarea key={v} variant={v} placeholder={v} rows={2} />
      ))}
    </div>
  ),
}

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров шрифта и отступов. `xs`/`sm` — для компактных форм, `lg`/`xl` — для акцентированных полей ввода.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-80">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Textarea key={s} size={s} placeholder={`size=${s}`} rows={2} />
      ))}
    </div>
  ),
}

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story:
          'Недоступное поле: opacity 50%, cursor-not-allowed. Данные видны, но не редактируются.',
      },
    },
  },
  args: { disabled: true, value: 'Недоступное поле', readOnly: true },
}

export const ReadOnly: Story = {
  name: 'State — readOnly',
  parameters: {
    docs: {
      description: {
        story:
          'Поле только для чтения с более светлым фоном (`bg-default-50`). Пользователь видит текст и может его копировать, но не редактировать.',
      },
    },
  },
  args: { readOnly: true, value: 'Только для чтения. Нельзя редактировать.' },
}

export const Resize: Story = {
  name: 'Resize — варианты ресайза',
  parameters: {
    docs: {
      description: {
        story:
          'Четыре режима изменения размера: `none` — фиксированный, `vertical` — только высота (по умолчанию), `horizontal` — только ширина, `both` — оба направления.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      {(['none', 'vertical', 'horizontal', 'both'] as const).map((r) => (
        <div key={r}>
          <p className="mb-1 text-xs text-default-500">resize={r}</p>
          <Textarea resize={r} placeholder={`resize: ${r}`} rows={3} />
        </div>
      ))}
    </div>
  ),
}
