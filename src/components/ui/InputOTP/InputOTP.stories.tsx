import type { Meta, StoryObj } from '@storybook/react'

import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from './InputOTP'

const meta: Meta<typeof InputOTP> = {
  title: 'Components/InputOTP',
  component: InputOTP,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Поле ввода одноразового кода (OTP) на основе библиотеки \`input-otp\`. Разбивает ввод на отдельные символьные слоты с анимацией курсора и поддержкой буфера обмена.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`InputOTP\` | корневой контейнер; принимает \`maxLength\` и \`onChange\` |
| \`InputOTPGroup\` | группа слотов; несколько групп разделяются \`InputOTPSeparator\` |
| \`InputOTPSlot\` | отдельный символьный слот; требует prop \`index\` |
| \`InputOTPSeparator\` | визуальный разделитель «-» между группами |

**variant** и **size** задаются на каждом \`InputOTPSlot\` независимо.
        `,
      },
    },
  },
  argTypes: {
    maxLength: {
      description: 'Максимальное количество символов (= количество слотов в сумме).',
      control: 'number',
      table: {
        type: { summary: 'number' },
      },
    },
    onChange: {
      description: 'Callback, вызывается при каждом изменении значения.',
      control: false,
      table: {
        type: { summary: '(value: string) => void' },
      },
    },
    value: {
      description: 'Управляемое значение кода (controlled mode).',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    disabled: {
      description: 'Отключает поле ввода, снижает opacity до 50%.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof InputOTP>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — 6-значный код',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартный 6-значный OTP-код в одной группе. Используется для верификации email или SMS.',
      },
    },
  },
  render: () => (
    <InputOTP maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
}

// ── PIN ───────────────────────────────────────────────────────────────────────

export const PIN4: Story = {
  name: 'Size — 4-значный PIN (lg)',
  parameters: {
    docs: {
      description: {
        story:
          '4-значный PIN-код с увеличенными слотами (`size="lg"`). Подходит для ввода на мобильных устройствах.',
      },
    },
  },
  render: () => (
    <InputOTP maxLength={4}>
      <InputOTPGroup>
        <InputOTPSlot index={0} size="lg" />
        <InputOTPSlot index={1} size="lg" />
        <InputOTPSlot index={2} size="lg" />
        <InputOTPSlot index={3} size="lg" />
      </InputOTPGroup>
    </InputOTP>
  ),
}

// ── Separator ─────────────────────────────────────────────────────────────────

export const WithSeparator: Story = {
  name: 'Separator — код с разделителем',
  parameters: {
    docs: {
      description: {
        story:
          '`InputOTPSeparator` визуально делит код на группы (например, 3+3). Улучшает читаемость длинных кодов.',
      },
    },
  },
  render: () => (
    <InputOTP maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров слота: от `xs` (h-6, w-6) до `xl` (h-14, w-14). Размер задаётся на каждом `InputOTPSlot`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex items-center gap-3">
          <span className="w-8 text-xs text-default-400">{s}</span>
          <InputOTP maxLength={4}>
            <InputOTPGroup>
              <InputOTPSlot index={0} size={s} />
              <InputOTPSlot index={1} size={s} />
              <InputOTPSlot index={2} size={s} />
              <InputOTPSlot index={3} size={s} />
            </InputOTPGroup>
          </InputOTP>
        </div>
      ))}
    </div>
  ),
}

// ── Danger ────────────────────────────────────────────────────────────────────

export const Danger: Story = {
  name: 'Variant — danger (ошибка кода)',
  parameters: {
    docs: {
      description: {
        story:
          '`variant="danger"` окрашивает рамку и кольцо фокуса в красный. Используй при неверно введённом коде вместе с сообщением об ошибке.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-2">
      <InputOTP maxLength={6} value="123456">
        <InputOTPGroup>
          <InputOTPSlot index={0} variant="danger" />
          <InputOTPSlot index={1} variant="danger" />
          <InputOTPSlot index={2} variant="danger" />
          <InputOTPSlot index={3} variant="danger" />
          <InputOTPSlot index={4} variant="danger" />
          <InputOTPSlot index={5} variant="danger" />
        </InputOTPGroup>
      </InputOTP>
      <p className="text-xs text-danger-600">Неверный код. Попробуйте снова.</p>
    </div>
  ),
}
