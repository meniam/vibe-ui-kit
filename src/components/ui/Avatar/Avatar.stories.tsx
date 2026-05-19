import type { Meta, StoryObj } from '@storybook/react'

import { Avatar, AvatarFallback, AvatarRoot } from './Avatar'

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Аватар пользователя с изображением и текстовым fallback.

Удобный компонент \`Avatar\` объединяет \`AvatarRoot\` + \`AvatarImage\` + \`AvatarFallback\`.
Prop \`fallback\` принимает полное имя — компонент автоматически извлекает инициалы (до двух слов).
Если \`src\` не задан или изображение не загрузилось, отображается fallback с цветной подложкой.

Для ручной сборки используй составной API: \`AvatarRoot\`, \`AvatarImage\`, \`AvatarFallback\`.

| prop | тип | default |
|------|-----|---------|
| \`variant\` | цветовая схема fallback | \`default\` |
| \`size\` | размер контейнера | \`md\` |
| \`src\` | URL изображения | — |
| \`fallback\` | полное имя (для инициалов) | — |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая схема fallback-фона при отсутствии изображения.',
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
        type: { summary: 'AvatarVariant' },
      },
    },
    size: {
      description: 'Размер контейнера аватара: от `xs` (24px) до `xl` (64px).',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'AvatarSize' },
      },
    },
    src: {
      description: 'URL изображения аватара. Если не задан — отображается fallback.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    alt: {
      description: 'Атрибут alt для изображения (для скринридеров).',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    fallback: {
      description:
        'Полное имя пользователя — компонент извлекает инициалы (первые буквы двух слов).',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для корневого элемента.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Avatar>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story: 'Интерактивный пример. Используй Controls внизу для изменения пропсов.',
      },
    },
  },
  args: { fallback: 'John Doe', size: 'md', variant: 'primary' },
}

// ── All Variants ──────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Десять цветовых схем fallback-фона. Используй `primary` для активных пользователей, `muted` или `default` — для неактивных или анонимных.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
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
        <div key={v} className="flex flex-col items-center gap-1">
          <Avatar variant={v} fallback={v} />
          <span className="text-xs text-default-500">{v}</span>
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
          'Пять размеров: от `xs` (24px) до `xl` (64px). Размер шрифта инициалов масштабируется автоматически.',
      },
    },
  },
  render: () => (
    <div className="flex items-end gap-3 p-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <div key={s} className="flex flex-col items-center gap-1">
          <Avatar variant="primary" size={s} fallback="Eugene Myazin" />
          <span className="text-xs text-default-400">{s}</span>
        </div>
      ))}
    </div>
  ),
}

// ── With Image ────────────────────────────────────────────────────────────────

export const WithImage: Story = {
  name: 'With Image — с фотографией',
  parameters: {
    docs: {
      description: {
        story:
          'При наличии `src` отображается изображение с `object-cover`. Fallback показывается, пока изображение загружается или при ошибке загрузки.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-3 p-4">
      <Avatar
        src="https://avatars.githubusercontent.com/u/1024025?v=4"
        alt="GitHub avatar"
        fallback="GH"
        size="lg"
      />
      <Avatar
        src="https://avatars.githubusercontent.com/u/1024025?v=4"
        alt="GitHub avatar"
        fallback="GH"
        size="md"
      />
    </div>
  ),
}

// ── Fallback Only ─────────────────────────────────────────────────────────────

export const FallbackOnly: Story = {
  name: 'Fallback — только инициалы',
  parameters: {
    docs: {
      description: {
        story:
          'Аватары без изображения: инициалы извлекаются автоматически из prop `fallback`. Компонент берёт первые буквы первых двух слов и переводит в верхний регистр.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-3 p-4">
      <Avatar fallback="Alice Smith" variant="primary" size="lg" />
      <Avatar fallback="Bob Jones" variant="success" size="lg" />
      <Avatar fallback="Carol White" variant="danger" size="lg" />
    </div>
  ),
}

// ── Group ─────────────────────────────────────────────────────────────────────

export const Group: Story = {
  name: 'Group — группа аватаров',
  parameters: {
    docs: {
      description: {
        story:
          'Стопка аватаров с отрицательным отступом `-space-x-2` и белым кольцом `ring-2 ring-white`. Используй для отображения участников задачи или встречи.',
      },
    },
  },
  render: () => (
    <div className="flex p-4">
      <div className="flex -space-x-2">
        {(['primary', 'success', 'warning', 'danger', 'info'] as const).map((v, i) => (
          <AvatarRoot key={v} size="md" className="ring-2 ring-white">
            <AvatarFallback variant={v} size="md">
              {String.fromCharCode(65 + i)}
            </AvatarFallback>
          </AvatarRoot>
        ))}
      </div>
    </div>
  ),
}
