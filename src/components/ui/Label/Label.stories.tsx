import type { Meta, StoryObj } from '@storybook/react'

import { Label } from './Label'

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Подпись для поля формы с поддержкой размера, обязательности и состояния disabled. Рендерится как нативный \`<label>\` — привязывай к полю через \`htmlFor\`.

**required** добавляет суффикс «*» красного цвета после текста. При комбинации \`required + disabled\` звёздочка затухает вместе с текстом.
        `,
      },
    },
  },
  argTypes: {
    size: {
      description: 'Размер шрифта метки.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'LabelSize' },
      },
    },
    required: {
      description:
        'Добавляет суффикс «*» в `text-danger-500` после текста. При `disabled` суффикс тоже затухает.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      description:
        'Переводит текст в приглушённый цвет `text-default-400` и устанавливает `cursor-not-allowed`.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      description: 'Текст метки.',
      control: 'text',
    },
    htmlFor: {
      description: 'ID связанного поля ввода (нативный атрибут `<label for>`).',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Label>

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
  args: { children: 'Email адрес', size: 'md' },
}

// ── Required ──────────────────────────────────────────────────────────────────

export const Required: Story = {
  name: 'Required — обязательное поле',
  parameters: {
    docs: {
      description: {
        story:
          '`required={true}` добавляет красную звёздочку «*» через CSS `after:content`. Семантически поле по-прежнему валидируется через нативный `required` атрибут на `<input>`.',
      },
    },
  },
  args: { children: 'Email адрес', required: true },
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story:
          '`disabled` снижает контрастность метки — визуально показывает, что связанное поле недоступно.',
      },
    },
  },
  args: { children: 'Email адрес', disabled: true },
}

// ── Required + Disabled ───────────────────────────────────────────────────────

export const RequiredAndDisabled: Story = {
  name: 'State — required + disabled',
  parameters: {
    docs: {
      description: {
        story:
          'Compound variant: при `required + disabled` звёздочка принимает тот же приглушённый цвет, что и текст.',
      },
    },
  },
  args: { children: 'Email адрес', required: true, disabled: true },
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров от `xs` до `xl`. Выбирай размер под size поля ввода для визуального баланса.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Label key={s} size={s} required>
          Метка размера {s}
        </Label>
      ))}
    </div>
  ),
}

// ── With input ────────────────────────────────────────────────────────────────

export const WithInput: Story = {
  name: 'Связка — Label + input',
  parameters: {
    docs: {
      description: {
        story:
          'Привязывай Label к полю через `htmlFor` / `id`. Клик по Label автоматически фокусирует поле ввода.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-1.5 p-4 w-64">
      <Label htmlFor="email" required>
        Email адрес
      </Label>
      <input
        id="email"
        type="email"
        placeholder="user@example.com"
        className="h-10 rounded-md border border-default-200 px-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
      />
    </div>
  ),
}
