import type { Meta, StoryObj } from '@storybook/react'

import { Badge } from './Badge'

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Компактная метка-бейдж для статусов, категорий и счётчиков. Рендерится как \`<span>\`.

**variant** определяет цветовую палитру, **mode** — визуальный стиль. Все комбинации поддержаны через compound variants.

| mode | описание |
|------|----------|
| \`solid\` | залитый фон — для статусов и тегов |
| \`outline\` | рамка без фона — для категорий |
| \`ghost\` | без рамки и фона — только цвет текста |

Принимает все стандартные атрибуты \`HTMLSpanElement\`. Поддерживает дочерние SVG-иконки для индикаторов состояния.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра бейджа.',
      control: 'select',
      options: [
        'default',
        'primary',
        'secondary',
        'success',
        'warning',
        'danger',
        'info',
        'light',
        'dark',
        'muted',
      ],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'BadgeVariant' },
      },
    },
    mode: {
      description: 'Визуальный стиль бейджа: залитый, с рамкой или прозрачный.',
      control: 'select',
      options: ['solid', 'outline', 'ghost'],
      table: {
        defaultValue: { summary: 'solid' },
        type: { summary: 'BadgeMode' },
      },
    },
    size: {
      description: 'Размер бейджа: высота и размер шрифта.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'sm' },
        type: { summary: 'BadgeSize' },
      },
    },
    children: {
      description: 'Содержимое бейджа: текст, иконка или их комбинация.',
      control: 'text',
    },
    className: {
      description: 'Дополнительные CSS-классы.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

// ── Playground ────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Интерактивный пример. Используй Controls внизу для изменения пропсов.',
      },
    },
  },
  args: { variant: 'primary', mode: 'solid', size: 'sm', children: 'Badge' },
}

// ── All Variants ──────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Десять цветовых палитр в режиме `solid`. `success` — для активных/выполненных, `danger` — для ошибок, `warning` — для предупреждений, `muted` — для архивных/неактивных.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2 p-4">
      {(
        [
          'default',
          'primary',
          'secondary',
          'success',
          'warning',
          'danger',
          'info',
          'light',
          'dark',
          'muted',
        ] as const
      ).map((v) => (
        <Badge key={v} variant={v} mode="solid">
          {v}
        </Badge>
      ))}
    </div>
  ),
}

// ── All Modes ─────────────────────────────────────────────────────────────────

export const AllModes: Story = {
  name: 'Modes — все стили',
  parameters: {
    docs: {
      description: {
        story:
          'Три визуальных режима для всех цветовых палитр. `solid` — основной для статусов, `outline` — для категорий, `ghost` — для лёгких меток в тексте.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 p-4">
      {(['solid', 'outline', 'ghost'] as const).map((m) => (
        <div key={m} className="flex flex-wrap gap-2">
          {(
            [
              'default',
              'primary',
              'secondary',
              'success',
              'warning',
              'danger',
              'info',
              'light',
              'dark',
              'muted',
            ] as const
          ).map((v) => (
            <Badge key={v} variant={v} mode={m}>
              {m}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
}

// ── All Sizes ─────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров. `xs` — для компактных таблиц, `sm` — по умолчанию, `md`/`lg`/`xl` — для крупных акцентных меток.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-3 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Badge key={s} variant="primary" size={s}>
          {s}
        </Badge>
      ))}
    </div>
  ),
}

// ── With Icon ─────────────────────────────────────────────────────────────────

export const WithIcon: Story = {
  name: 'With Icon — с иконкой статуса',
  parameters: {
    docs: {
      description: {
        story:
          'SVG-иконка внутри бейджа для индикаторов онлайн-статуса. Используй круг (`<circle>`) или другие простые формы для минималистичных маркеров.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2 p-4">
      <Badge variant="success">
        <svg className="h-2.5 w-2.5 fill-current" viewBox="0 0 8 8">
          <circle cx="4" cy="4" r="3" />
        </svg>
        Active
      </Badge>
      <Badge variant="danger">
        <svg className="h-2.5 w-2.5 fill-current" viewBox="0 0 8 8">
          <circle cx="4" cy="4" r="3" />
        </svg>
        Offline
      </Badge>
      <Badge variant="warning">
        <svg className="h-2.5 w-2.5 fill-current" viewBox="0 0 8 8">
          <circle cx="4" cy="4" r="3" />
        </svg>
        Pending
      </Badge>
    </div>
  ),
}
