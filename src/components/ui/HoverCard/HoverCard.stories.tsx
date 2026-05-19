import type { Meta, StoryObj } from '@storybook/react'

import { HoverCardContent, HoverCardRoot, HoverCardTrigger } from './HoverCard'

const meta: Meta<typeof HoverCardRoot> = {
  title: 'Components/HoverCard',
  component: HoverCardRoot,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="flex items-center justify-center p-12">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Всплывающая карточка при наведении курсора, на основе Radix UI HoverCard. Открывается после задержки \`openDelay\` (Default: 700ms) и закрывается после \`closeDelay\` (Default: 300ms).

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`HoverCardRoot\` | корневой контейнер; принимает \`openDelay\`, \`closeDelay\` |
| \`HoverCardTrigger\` | элемент, при наведении на который открывается карточка |
| \`HoverCardContent\` | тело карточки (Default: \`align="center"\`, \`sideOffset=4\`) |

Типичный usecase — превью профиля пользователя при наведении на его @упоминание, превью ссылки или дополнительная информация о сущности.
        `,
      },
    },
  },
  argTypes: {
    openDelay: {
      description: 'Задержка перед открытием карточки в мс.',
      control: 'number',
      table: {
        defaultValue: { summary: '700' },
        type: { summary: 'number' },
      },
    },
    closeDelay: {
      description: 'Задержка перед закрытием карточки в мс.',
      control: 'number',
      table: {
        defaultValue: { summary: '300' },
        type: { summary: 'number' },
      },
    },
    open: {
      description: 'Управляемое состояние открытия карточки.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    onOpenChange: {
      description: 'Колбэк изменения состояния открытия.',
      control: false,
      table: {
        type: { summary: '(open: boolean) => void' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof HoverCardRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground — профиль пользователя',
  parameters: {
    docs: {
      description: {
        story:
          'Типичный usecase: наведи на @username — появится карточка с информацией о пользователе. HoverCard открывается после 700ms задержки.',
      },
    },
  },
  render: () => (
    <HoverCardRoot>
      <HoverCardTrigger asChild>
        <a href="#" className="text-primary-600 underline text-sm">
          @username
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-xs font-medium text-primary-700">
              U
            </div>
            <div>
              <p className="text-sm font-semibold text-default-900">Пользователь</p>
              <p className="text-xs text-default-500">@username</p>
            </div>
          </div>
          <p className="text-xs text-default-600">Разработчик UI-компонентов. Автор vibe-ui-kit.</p>
          <p className="text-xs text-default-400">Зарегистрирован: Январь 2024</p>
        </div>
      </HoverCardContent>
    </HoverCardRoot>
  ),
}

// ── Custom delays ─────────────────────────────────────────────────────────────

export const QuickOpen: Story = {
  name: 'openDelay — быстрое открытие',
  parameters: {
    docs: {
      description: {
        story:
          '`openDelay={0}` убирает задержку перед открытием. Используй для элементов интерфейса, где быстрый доступ к информации важнее предотвращения случайных срабатываний.',
      },
    },
  },
  render: () => (
    <HoverCardRoot openDelay={0} closeDelay={100}>
      <HoverCardTrigger asChild>
        <button className="rounded-md border border-default-200 px-3 py-1.5 text-sm text-default-700 hover:bg-default-50">
          Наведи — открывается мгновенно
        </button>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="text-sm text-default-700">
          Открывается без задержки (<code className="text-xs">openDelay=0</code>).
        </p>
      </HoverCardContent>
    </HoverCardRoot>
  ),
}

// ── Rich content ──────────────────────────────────────────────────────────────

export const RichContent: Story = {
  name: 'Pattern — карточка-превью',
  parameters: {
    docs: {
      description: {
        story:
          'HoverCardContent принимает любой JSX. Используй для превью статей, проектов, задач — любых сущностей, по которым нужна быстрая информация без перехода.',
      },
    },
  },
  render: () => (
    <HoverCardRoot>
      <HoverCardTrigger asChild>
        <a href="#" className="text-primary-600 underline text-sm font-medium">
          Проект «Vibe UI Kit»
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="space-y-3">
          <div className="h-24 rounded-md bg-linear-to-br from-primary-100 to-primary-200 flex items-center justify-center">
            <span className="text-primary-600 font-semibold text-sm">vibe-ui-kit</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-default-900 mb-0.5">Vibe UI Kit</p>
            <p className="text-xs text-default-500">
              React UI-кит с tailwind-variants, Storybook и TypeScript.
            </p>
          </div>
          <div className="flex gap-3 text-xs text-default-400">
            <span>⭐ 128</span>
            <span>🍴 34</span>
            <span>TypeScript</span>
          </div>
        </div>
      </HoverCardContent>
    </HoverCardRoot>
  ),
}
