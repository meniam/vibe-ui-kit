import type { Meta, StoryObj } from '@storybook/react'

import { AspectRatio } from './AspectRatio'

const meta: Meta<typeof AspectRatio> = {
  title: 'Components/AspectRatio',
  component: AspectRatio,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Обёртка над Radix UI AspectRatio, фиксирует соотношение сторон контейнера.

Содержимое растягивается на весь контейнер — используй \`className="object-cover w-full h-full"\` на изображении.
Применяется для изображений, видео, карточек с превью и других медиа-элементов, которым нужно сохранять пропорции при изменении ширины родителя.

Variant / mode / size не предусмотрены.
        `,
      },
    },
  },
  argTypes: {
    ratio: {
      description: 'Соотношение сторон контейнера (ширина / высота). Например: `16/9`, `4/3`, `1`.',
      control: 'number',
      table: {
        defaultValue: { summary: '1' },
        type: { summary: 'number' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для корневого элемента.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof AspectRatio>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — 16:9',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартное соотношение для видео и превью страниц. Ширина 320px, высота вычисляется автоматически.',
      },
    },
  },
  render: () => (
    <div className="w-80">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-md bg-default-100">
        <div className="flex h-full items-center justify-center text-default-500 text-sm">
          16 : 9
        </div>
      </AspectRatio>
    </div>
  ),
}

// ── Square ────────────────────────────────────────────────────────────────────

export const Square: Story = {
  name: 'Square — 1:1',
  parameters: {
    docs: {
      description: {
        story:
          'Квадратное соотношение для аватаров, карточек товаров и иконок. `ratio={1}` — значение по умолчанию.',
      },
    },
  },
  render: () => (
    <div className="w-48">
      <AspectRatio
        ratio={1}
        className="overflow-hidden rounded-full bg-primary-100 flex items-center justify-center"
      >
        <span className="text-primary-600 font-semibold">1 : 1</span>
      </AspectRatio>
    </div>
  ),
}

// ── Common Ratios ─────────────────────────────────────────────────────────────

export const CommonRatios: Story = {
  name: 'Common Ratios — типичные форматы',
  parameters: {
    docs: {
      description: {
        story:
          'Популярные соотношения сторон: 16:9 (видео), 4:3 (фото), 3:2 (обложки), 1:1 (квадрат), 9:16 (вертикальное видео).',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-end gap-4">
      {(
        [
          { ratio: 16 / 9, label: '16:9' },
          { ratio: 4 / 3, label: '4:3' },
          { ratio: 3 / 2, label: '3:2' },
          { ratio: 1, label: '1:1' },
        ] as const
      ).map(({ ratio, label }) => (
        <div key={label} className="w-32">
          <AspectRatio ratio={ratio} className="overflow-hidden rounded-md bg-default-100">
            <div className="flex h-full items-center justify-center text-default-500 text-xs font-medium">
              {label}
            </div>
          </AspectRatio>
          <p className="mt-1 text-center text-xs text-default-400">{label}</p>
        </div>
      ))}
    </div>
  ),
}
