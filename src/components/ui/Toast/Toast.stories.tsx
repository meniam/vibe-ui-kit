import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from './Toast'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Уведомления на основе Radix UI Toast.

**variant** задаёт цветовое оформление уведомления. Для работы необходимо:
1. Обернуть приложение в \`ToastProvider\`
2. Добавить \`ToastViewport\` — точку рендера (фиксированный блок в углу экрана)

**Составной API:**

| Компонент | Назначение |
|-----------|------------|
| \`ToastProvider\` | Провайдер (один раз в корне) |
| \`ToastViewport\` | Контейнер отображения уведомлений |
| \`Toast\` | Само уведомление; принимает \`variant\` |
| \`ToastTitle\` | Заголовок уведомления |
| \`ToastDescription\` | Текст описания |
| \`ToastAction\` | Кнопка действия (требует \`altText\` для доступности) |
| \`ToastClose\` | Кнопка закрытия с иконкой × |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовое оформление уведомления.',
      control: 'select',
      options: ['default', 'success', 'warning', 'danger', 'info'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'ToastVariant' },
      },
    },
    duration: {
      description: 'Время показа уведомления в миллисекундах.',
      control: 'number',
      table: {
        defaultValue: { summary: '5000' },
        type: { summary: 'number' },
      },
    },
    open: {
      description: 'Управляемое состояние видимости уведомления.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Toast>

function ToastDemo({
  variant,
}: {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
}) {
  const [open, setOpen] = React.useState(false)

  return (
    <ToastProvider>
      <Button
        onClick={() => {
          setOpen(true)
        }}
      >
        Показать уведомление
      </Button>
      <Toast open={open} onOpenChange={setOpen} {...(variant !== undefined && { variant })}>
        <div className="grid gap-1">
          <ToastTitle>Заголовок</ToastTitle>
          <ToastDescription>Описание уведомления.</ToastDescription>
        </div>
        <ToastAction altText="Действие" asChild>
          <button className="shrink-0 rounded-md border border-default-200 px-2 py-1 text-xs hover:bg-default-50">
            Действие
          </button>
        </ToastAction>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  )
}

export const Default: Story = {
  name: 'Default — базовый вариант',
  parameters: {
    docs: {
      description: {
        story: 'Стандартное уведомление без явного variant. Нажми кнопку для отображения.',
      },
    },
  },
  render: () => <ToastDemo />,
}

export const AllVariants: Story = {
  name: 'Variants — все варианты',
  parameters: {
    docs: {
      description: {
        story:
          'Пять цветовых вариантов уведомлений: `default` — нейтральный, `success` — успех, `warning` — предупреждение, `danger` — ошибка, `info` — информация.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(['default', 'success', 'warning', 'danger', 'info'] as const).map((v) => (
        <ToastDemo key={v} variant={v} />
      ))}
    </div>
  ),
}

export const WithoutAction: Story = {
  name: 'Без кнопки действия',
  parameters: {
    docs: {
      description: {
        story:
          'Минимальное уведомление: только заголовок, описание и кнопка закрытия. Подходит для простых информационных сообщений.',
      },
    },
  },
  render: () => {
    function SimpleDemo() {
      const [open, setOpen] = React.useState(false)
      return (
        <ToastProvider>
          <Button variant="success" onClick={() => setOpen(true)}>
            Показать
          </Button>
          <Toast open={open} onOpenChange={setOpen} variant="success">
            <div className="grid gap-1">
              <ToastTitle>Сохранено</ToastTitle>
              <ToastDescription>Изменения успешно применены.</ToastDescription>
            </div>
            <ToastClose />
          </Toast>
          <ToastViewport />
        </ToastProvider>
      )
    }
    return <SimpleDemo />
  },
}
