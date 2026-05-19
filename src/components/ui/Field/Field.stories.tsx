import type { Meta, StoryObj } from '@storybook/react'

import { Field } from './Field'

import { Input } from '@/components/ui/Input'
import { NativeSelect } from '@/components/ui/NativeSelect'
import { Textarea } from '@/components/ui/Textarea'

const meta: Meta<typeof Field> = {
  title: 'Components/Field',
  component: Field,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Обёртка для полей формы: лейбл + контрол + вспомогательный текст / ошибка.

Компонент не рендерит сам контрол — передавай его как \`children\`. Связывает лейбл с контролом через \`htmlFor\`.

При наличии \`error\` вспомогательный текст отображается красным цветом и \`helperText\` игнорируется. Используй это для отображения ошибок валидации.

| проп | описание |
|------|----------|
| \`label\` | текст лейбла |
| \`htmlFor\` | id связанного контрола |
| \`required\` | помечает лейбл звёздочкой |
| \`disabled\` | визуально отключает лейбл |
| \`error\` | текст ошибки (красный) |
| \`helperText\` | подсказка (серый), игнорируется при \`error\` |
| \`size\` | размер лейбла (наследует LabelSize) |
        `,
      },
    },
  },
  argTypes: {
    size: {
      description: 'Размер лейбла — наследует значения `LabelSize`.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        type: { summary: 'LabelSize' },
      },
    },
    required: {
      description: 'Помечает лейбл как обязательное поле (добавляет `*`).',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      description: 'Визуально отключает лейбл (снижает opacity).',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    label: {
      description: 'Текст лейбла. Рендерится через компонент Label.',
      control: 'text',
    },
    htmlFor: {
      description: 'Атрибут `for` лейбла — id связанного контрола для доступности.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    error: {
      description: 'Текст ошибки — отображается красным. При наличии `helperText` игнорируется.',
      control: 'text',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    helperText: {
      description: 'Подсказка под полем — серый текст. Скрывается если передан `error`.',
      control: 'text',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    children: {
      description: 'Контрол формы: Input, NativeSelect, Textarea и т.д.',
      control: false,
    },
    className: {
      description: 'Дополнительные CSS-классы для корневого `<div>`.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Field>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground — базовое поле',
  parameters: {
    docs: {
      description: {
        story:
          'Минимальный вариант: лейбл + Input без дополнительного текста. Используй как основу для полей формы.',
      },
    },
  },
  render: () => (
    <Field label="Email адрес" htmlFor="email" className="w-72">
      <Input id="email" placeholder="user@example.com" />
    </Field>
  ),
}

// ── With error ────────────────────────────────────────────────────────────────

export const WithError: Story = {
  name: 'State — ошибка валидации',
  parameters: {
    docs: {
      description: {
        story:
          'Поле с ошибкой: `error` выводит красный текст внизу, `required` помечает лейбл звёздочкой, `variant="danger"` на Input окрашивает рамку красным.',
      },
    },
  },
  render: () => (
    <Field
      label="Email адрес"
      htmlFor="email-err"
      required
      error="Некорректный email адрес"
      className="w-72"
    >
      <Input id="email-err" variant="danger" defaultValue="not-an-email" />
    </Field>
  ),
}

// ── With helper ───────────────────────────────────────────────────────────────

export const WithHelper: Story = {
  name: 'State — подсказка',
  parameters: {
    docs: {
      description: {
        story:
          '`helperText` показывает серую подсказку под полем. Используй для требований к формату, ограничений длины или другой полезной информации.',
      },
    },
  },
  render: () => (
    <Field
      label="Пароль"
      htmlFor="password"
      helperText="Минимум 8 символов, одна заглавная буква."
      className="w-72"
    >
      <Input id="password" type="password" placeholder="••••••••" />
    </Field>
  ),
}

// ── With select ───────────────────────────────────────────────────────────────

export const WithSelect: Story = {
  name: 'Children — NativeSelect',
  parameters: {
    docs: {
      description: {
        story:
          'Field работает с любым контролом формы: NativeSelect, Textarea, Checkbox и т.д. Передавай контрол как `children`.',
      },
    },
  },
  render: () => (
    <Field label="Страна" htmlFor="country" required className="w-72">
      <NativeSelect id="country">
        <option value="">Выберите страну...</option>
        <option value="ru">Россия</option>
        <option value="us">США</option>
        <option value="de">Германия</option>
      </NativeSelect>
    </Field>
  ),
}

// ── With textarea ─────────────────────────────────────────────────────────────

export const WithTextarea: Story = {
  name: 'Children — Textarea',
  parameters: {
    docs: {
      description: {
        story: 'Field с Textarea и `helperText`. Подходит для полей с многострочным вводом.',
      },
    },
  },
  render: () => (
    <Field label="Описание" htmlFor="description" helperText="До 500 символов." className="w-72">
      <Textarea id="description" placeholder="Опишите проблему подробно..." rows={4} />
    </Field>
  ),
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story:
          '`disabled` на Field снижает opacity лейбла. Не забудь также передать `disabled` на сам контрол — Field не прокидывает этот проп автоматически.',
      },
    },
  },
  render: () => (
    <Field label="Email" htmlFor="email-dis" disabled required className="w-72">
      <Input id="email-dis" disabled placeholder="Недоступно" />
    </Field>
  ),
}

// ── All sizes ─────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры лейбла',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров лейбла через `size`. Input масштабируется отдельно через собственный проп `size` — их нужно синхронизировать вручную.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 w-72">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Field key={s} label={`Поле (${s})`} htmlFor={`f-${s}`} size={s} required>
          <Input id={`f-${s}`} size={s} placeholder="Значение" />
        </Field>
      ))}
    </div>
  ),
}
