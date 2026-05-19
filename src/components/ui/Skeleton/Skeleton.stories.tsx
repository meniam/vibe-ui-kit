import type { Meta, StoryObj } from '@storybook/react'

import { Skeleton } from './Skeleton'

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Анимированный placeholder для загружаемого контента.

Рендерится как \`<div aria-hidden="true">\` с пульсирующей серой заливкой. Размер и форма задаются исключительно через \`className\` — нет вариантов или пропсов размера. Используй Tailwind-классы \`h-*\`, \`w-*\`, \`rounded-*\` для подгонки под макет.

Типовые применения: заглушка текстовых строк, карточек, аватаров, кнопок — любых элементов, пока данные ещё загружаются.
        `,
      },
    },
  },
  argTypes: {
    className: {
      description:
        'CSS-классы для управления размером и формой skeleton. Используй `h-*`, `w-*`, `rounded-*`.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Skeleton>

export const Default: Story = {
  name: 'Default — базовый пример',
  parameters: {
    docs: {
      description: {
        story:
          'Минимальный пример: одиночный skeleton с заданными шириной и высотой через className.',
      },
    },
  },
  render: () => <Skeleton className="h-10 w-48" />,
}

export const TextLines: Story = {
  name: 'Text lines — строки текста',
  parameters: {
    docs: {
      description: {
        story:
          'Имитация нескольких строк текста убывающей ширины — классический паттерн загрузки абзаца.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-2 w-64 p-4">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-4/6" />
    </div>
  ),
}

export const CardSkeleton: Story = {
  name: 'Card — заглушка карточки',
  parameters: {
    docs: {
      description: {
        story:
          'Полная структура скелетона для карточки: заголовок, тело из трёх строк и кнопка действия внизу.',
      },
    },
  },
  render: () => (
    <div className="rounded-lg border border-default-200 p-4 w-64 space-y-3">
      <Skeleton className="h-5 w-3/4" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
      </div>
      <Skeleton className="h-8 w-24" />
    </div>
  ),
}

export const AvatarSkeleton: Story = {
  name: 'Avatar — заглушка пользователя',
  parameters: {
    docs: {
      description: {
        story:
          'Паттерн «аватар + имя + подпись» — часто используется в списках пользователей и комментариях.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-3 p-4">
      <Skeleton className="h-10 w-10 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  ),
}
