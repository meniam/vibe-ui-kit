import {
  EnvelopeIcon,
  EyeIcon,
  EyeSlashIcon,
  GlobeAltIcon,
  MagnifyingGlassIcon,
  UserIcon,
} from '@heroicons/react/24/outline'
import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './InputGroup'

const meta: Meta<typeof InputGroup> = {
  title: 'Components/InputGroup',
  component: InputGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Составное поле ввода с аддонами, кнопками и текстовыми префиксами. Обёртка-контейнер с общей рамкой и focus-within кольцом.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`InputGroup\` | обёртка-контейнер; принимает \`variant\` |
| \`InputGroupAddon\` | аддон (иконка, текст, кнопка); \`align\` управляет позицией |
| \`InputGroupButton\` | кнопка внутри аддона (ghost/xs по умолчанию) |
| \`InputGroupText\` | текстовый/иконочный элемент внутри аддона |
| \`InputGroupInput\` | нативный \`<input>\` без собственной рамки |
| \`InputGroupTextarea\` | нативный \`<textarea>\` без собственной рамки |

**variant** меняет цвет рамки и кольца фокуса. **size** задаётся на \`InputGroupInput\` / \`InputGroupTextarea\`.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра рамки и кольца фокуса контейнера.',
      control: 'select',
      options: ['default', 'muted', 'info', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'InputGroupVariant' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для контейнера.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof InputGroup>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовое поле',
  parameters: {
    docs: {
      description: {
        story:
          'Минимальная конфигурация: `InputGroup` + `InputGroupInput`. Рамка появляется из variant `default`.',
      },
    },
  },
  render: () => (
    <div className="w-80">
      <InputGroup>
        <InputGroupInput placeholder="Введите значение" />
      </InputGroup>
    </div>
  ),
}

// ── Icons ─────────────────────────────────────────────────────────────────────

export const WithStartIcon: Story = {
  name: 'Addon — иконка слева',
  parameters: {
    docs: {
      description: {
        story:
          '`InputGroupAddon` по умолчанию размещается слева (`align="inline-start"`). Клик на аддон фокусирует input.',
      },
    },
  },
  render: () => (
    <div className="w-80">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon className="h-4 w-4" />
        </InputGroupAddon>
        <InputGroupInput placeholder="Поиск..." />
      </InputGroup>
    </div>
  ),
}

export const WithEndIcon: Story = {
  name: 'Addon — иконка справа',
  parameters: {
    docs: {
      description: {
        story:
          '`align="inline-end"` помещает аддон в конец строки. Используй для визуальных подсказок формата ввода.',
      },
    },
  },
  render: () => (
    <div className="w-80">
      <InputGroup>
        <InputGroupInput placeholder="Email" />
        <InputGroupAddon align="inline-end">
          <EnvelopeIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

export const WithBothIcons: Story = {
  name: 'Addon — иконки с двух сторон',
  parameters: {
    docs: {
      description: {
        story:
          'Комбинация `inline-start` и `inline-end` аддонов. Подходит для полей с типом и форматом.',
      },
    },
  },
  render: () => (
    <div className="w-80">
      <InputGroup>
        <InputGroupAddon>
          <UserIcon className="h-4 w-4" />
        </InputGroupAddon>
        <InputGroupInput placeholder="Имя пользователя" />
        <InputGroupAddon align="inline-end">
          <EnvelopeIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

// ── Text addons ───────────────────────────────────────────────────────────────

export const WithTextAddon: Story = {
  name: 'Addon — текстовый префикс/суффикс',
  parameters: {
    docs: {
      description: {
        story:
          '`InputGroupText` внутри аддона показывает статичный текст — протокол, домен или другой контекст ввода.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-80">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="example.com" />
        <InputGroupAddon align="inline-end">
          <GlobeAltIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="username" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@gmail.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

// ── Buttons ───────────────────────────────────────────────────────────────────

export const WithButton: Story = {
  name: 'Button — кнопка внутри аддона',
  parameters: {
    docs: {
      description: {
        story:
          '`InputGroupButton` — это `Button` с `mode="ghost"`, `size="xs"` и скруглёнными углами. Используй для действий «Найти», «Очистить», переключения видимости пароля.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-80">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon className="h-4 w-4" />
        </InputGroupAddon>
        <InputGroupInput placeholder="Поиск..." />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="primary" mode="solid" size="xs">
            Найти
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Введите значение" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton mode="utility" size="xs">
            <EyeIcon className="h-4 w-4" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

function PasswordInput() {
  const [show, setShow] = useState(false)
  return (
    <InputGroup>
      <InputGroupInput type={show ? 'text' : 'password'} placeholder="Пароль" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          mode="utility"
          size="xs"
          onClick={() => {
            setShow((s) => !s)
          }}
        >
          {show ? <EyeSlashIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

export const PasswordToggle: Story = {
  name: 'Button — переключение видимости пароля',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример: кнопка внутри аддона переключает тип поля между `password` и `text`.',
      },
    },
  },
  render: () => (
    <div className="w-80">
      <PasswordInput />
    </div>
  ),
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все состояния',
  parameters: {
    docs: {
      description: {
        story:
          'Шесть variant: `default` — нейтральный, `muted` — приглушённый фон, `info/success/warning/danger` — семантические состояния валидации.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-80">
      {(['default', 'muted', 'info', 'success', 'warning', 'danger'] as const).map((v) => (
        <InputGroup key={v} variant={v}>
          <InputGroupAddon>
            <MagnifyingGlassIcon className="h-4 w-4" />
          </InputGroupAddon>
          <InputGroupInput placeholder={v} />
        </InputGroup>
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
          'Размер задаётся на `InputGroupInput`, а не на контейнере. Высота от `h-8` (xs) до `h-12` (xl).',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-80">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <InputGroup key={s}>
          <InputGroupAddon>
            <MagnifyingGlassIcon className="h-4 w-4" />
          </InputGroupAddon>
          <InputGroupInput size={s} placeholder={`size: ${s}`} />
        </InputGroup>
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
        story:
          'Атрибут `disabled` на `InputGroupInput` автоматически затемняет весь контейнер через `has-[:disabled]`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-80">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon className="h-4 w-4" />
        </InputGroupAddon>
        <InputGroupInput placeholder="Отключено" disabled />
      </InputGroup>
    </div>
  ),
}

// ── Block addons ──────────────────────────────────────────────────────────────

export const BlockAddons: Story = {
  name: 'Addon — блочные аддоны (textarea)',
  parameters: {
    docs: {
      description: {
        story:
          '`align="block-start"` / `"block-end"` размещает аддон на всю ширину над или под полем. Идеально для textarea с тулбаром или счётчиком символов.',
      },
    },
  },
  render: () => (
    <div className="w-80">
      <InputGroup>
        <InputGroupTextarea placeholder="Комментарий..." className="min-h-24" />
        <InputGroupAddon align="block-end">
          <InputGroupText>0 / 280</InputGroupText>
          <InputGroupButton variant="primary" mode="solid" size="xs" className="ml-auto">
            Отправить
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}
