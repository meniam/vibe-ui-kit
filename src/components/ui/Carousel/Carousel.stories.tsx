import type { Meta, StoryObj } from '@storybook/react'

import {
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselRoot,
} from './Carousel'

const meta: Meta<typeof CarouselRoot> = {
  title: 'Components/Carousel',
  component: CarouselRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Карусель слайдов на базе **Embla Carousel**. Поддерживает горизонтальную и вертикальную прокрутку.

Составной API:

| Подкомпонент | Описание |
|---|---|
| \`CarouselRoot\` | Корневой контейнер, инициализирует Embla и предоставляет контекст |
| \`CarouselContent\` | Прокручиваемая область (flex-контейнер слайдов) |
| \`CarouselItem\` | Отдельный слайд (\`role="group"\`) |
| \`CarouselPrevious\` | Кнопка «назад», автоматически блокируется на первом слайде |
| \`CarouselNext\` | Кнопка «вперёд», автоматически блокируется на последнем слайде |

Хук \`useCarousel()\` даёт доступ к Embla API и методам \`scrollPrev\`/\`scrollNext\` из любого
дочернего компонента внутри \`CarouselRoot\`. Проп \`opts\` передаётся напрямую в \`useEmblaCarousel\`.
        `,
      },
    },
  },
  argTypes: {
    orientation: {
      description: 'Направление прокрутки карусели.',
      control: 'select',
      options: ['horizontal', 'vertical'],
      table: {
        defaultValue: { summary: 'horizontal' },
        type: { summary: "'horizontal' | 'vertical'" },
      },
    },
    opts: {
      description: 'Опции Embla Carousel, передаются напрямую в `useEmblaCarousel`.',
      control: false,
      table: {
        type: { summary: 'EmblaOptionsType' },
      },
    },
    setApi: {
      description: 'Колбэк для получения Embla API снаружи.',
      control: false,
      table: {
        type: { summary: '(api: CarouselApi) => void' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof CarouselRoot>

const slides = Array.from({ length: 5 }, (_, i) => i + 1)

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — горизонтальная карусель',
  parameters: {
    docs: {
      description: {
        story:
          'Базовая горизонтальная карусель с кнопками навигации. Один слайд на экране, кнопки отключаются на крайних позициях.',
      },
    },
  },
  render: () => (
    <CarouselRoot className="w-full max-w-xs mx-auto">
      <CarouselContent>
        {slides.map((n) => (
          <CarouselItem key={n}>
            <div className="flex h-40 items-center justify-center rounded-lg bg-default-100 border border-default-200">
              <span className="text-2xl font-semibold text-default-600">{n}</span>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </CarouselRoot>
  ),
}

// ── Multiple items ────────────────────────────────────────────────────────────

export const MultipleItems: Story = {
  name: 'Multiple Items — несколько слайдов',
  parameters: {
    docs: {
      description: {
        story:
          'Три слайда одновременно через `basis-1/3` на `CarouselItem`. Опция `align: "start"` выравнивает слайды по левому краю.',
      },
    },
  },
  render: () => (
    <CarouselRoot className="w-full max-w-sm mx-auto" opts={{ align: 'start' }}>
      <CarouselContent>
        {slides.map((n) => (
          <CarouselItem key={n} className="basis-1/3">
            <div className="flex h-24 items-center justify-center rounded-lg bg-primary-100 border border-primary-200">
              <span className="font-semibold text-primary-700">{n}</span>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </CarouselRoot>
  ),
}

// ── Vertical ──────────────────────────────────────────────────────────────────

export const Vertical: Story = {
  name: 'Vertical — вертикальная прокрутка',
  parameters: {
    docs: {
      description: {
        story:
          '`orientation="vertical"` переключает карусель на вертикальную прокрутку. Кнопки навигации перемещаются сверху и снизу.',
      },
    },
  },
  render: () => (
    <CarouselRoot orientation="vertical" className="w-full max-w-xs mx-auto h-64">
      <CarouselContent className="h-64">
        {slides.map((n) => (
          <CarouselItem key={n}>
            <div className="flex h-24 items-center justify-center rounded-lg bg-success-100 border border-success-200">
              <span className="text-xl font-semibold text-success-700">{n}</span>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </CarouselRoot>
  ),
}
