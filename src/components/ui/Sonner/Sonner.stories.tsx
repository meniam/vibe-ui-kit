import type { Meta, StoryObj } from '@storybook/react'
import { toast } from 'sonner'

import { Toaster } from './Sonner'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof Toaster> = {
  title: 'Components/Sonner',
  component: Toaster,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Тонкий враппер над библиотекой **sonner** для показа всплывающих уведомлений (toast).

Предустановлены: \`gap=12\`, \`richColors=true\`. Все остальные пропы sonner \`Toaster\` пробрасываются напрямую.

Помести \`<Toaster />\` **один раз** в корень приложения. Для показа уведомлений используй функции \`toast()\` из пакета \`sonner\`:

\`\`\`ts
import { toast } from 'sonner'

toast('Стандартное уведомление')
toast.success('Операция выполнена')
toast.error('Произошла ошибка')
toast.warning('Обратите внимание')
toast.info('Информация')
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    position: {
      description: 'Позиция контейнера уведомлений на экране.',
      control: 'select',
      options: [
        'top-left',
        'top-center',
        'top-right',
        'bottom-left',
        'bottom-center',
        'bottom-right',
      ],
      table: {
        defaultValue: { summary: 'bottom-right' },
        type: { summary: 'string' },
      },
    },
    duration: {
      description: 'Время показа уведомления в миллисекундах.',
      control: 'number',
      table: {
        defaultValue: { summary: '4000' },
        type: { summary: 'number' },
      },
    },
    richColors: {
      description: 'Включает насыщенные цвета для success/error/warning/info уведомлений.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    closeButton: {
      description: 'Показывает кнопку закрытия в каждом уведомлении.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="p-4">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Toaster>

export const Default: Story = {
  name: 'Все типы уведомлений',
  parameters: {
    docs: {
      description: {
        story:
          'Нажми кнопки для показа уведомлений разных типов. `<Toaster />` должен быть подключён один раз в корне приложения.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toaster />
      <Button onClick={() => toast('Стандартное уведомление')}>Default</Button>
      <Button variant="success" onClick={() => toast.success('Операция выполнена успешно')}>
        Success
      </Button>
      <Button variant="danger" onClick={() => toast.error('Произошла ошибка')}>
        Error
      </Button>
      <Button variant="warning" onClick={() => toast.warning('Обратите внимание')}>
        Warning
      </Button>
      <Button variant="info" onClick={() => toast.info('Информация')}>
        Info
      </Button>
    </div>
  ),
}

export const WithCloseButton: Story = {
  name: 'С кнопкой закрытия',
  parameters: {
    docs: {
      description: {
        story: 'Параметр `closeButton` добавляет кнопку ручного закрытия к каждому уведомлению.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toaster closeButton />
      <Button onClick={() => toast.success('Можно закрыть вручную')}>Показать</Button>
    </div>
  ),
}

export const WithAction: Story = {
  name: 'С кнопкой действия',
  parameters: {
    docs: {
      description: {
        story:
          'Уведомление с кнопкой действия — полезно для операций типа "Отменить" или "Перейти".',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toaster />
      <Button
        onClick={() =>
          toast('Файл удалён', {
            action: {
              label: 'Отменить',
              onClick: () => toast.success('Удаление отменено'),
            },
          })
        }
      >
        Удалить с отменой
      </Button>
    </div>
  ),
}
