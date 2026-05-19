import type { Meta, StoryObj } from '@storybook/react'

import { Typography } from './Typography'

const meta: Meta<typeof Typography> = {
  title: 'Components/Typography',
  component: Typography,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Типографический компонент с семантическими вариантами.

Каждый **variant** по умолчанию рендерит соответствующий HTML-элемент (\`h1\`→\`<h1>\`, \`p\`→\`<p>\`, \`code\`→\`<code>\` и т.д.). Проп **as** позволяет переопределить тег при сохранении стилей варианта.

| variant | HTML по умолчанию | применение |
|---------|------------------|------------|
| \`h1\`–\`h6\` | \`<h1>\`–\`<h6>\` | Заголовки разных уровней |
| \`p\` | \`<p>\` | Обычный абзац |
| \`lead\` | \`<p>\` | Вводный абзац увеличенным шрифтом |
| \`large\` | \`<p>\` | Акцентированный текст полужирным |
| \`small\` | \`<p>\` | Мелкий вспомогательный текст |
| \`muted\` | \`<p>\` | Вторичный текст приглушённого цвета |
| \`code\` | \`<code>\` | Инлайн-код с монопространственным шрифтом |
| \`blockquote\` | \`<blockquote>\` | Цитата с левой рамкой |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Стилевой вариант текста. Определяет размер, вес, высоту строки и цвет.',
      control: 'select',
      options: [
        'h1',
        'h2',
        'h3',
        'h4',
        'h5',
        'h6',
        'p',
        'lead',
        'large',
        'small',
        'muted',
        'code',
        'blockquote',
      ],
      table: {
        defaultValue: { summary: 'p' },
        type: { summary: 'TypographyVariant' },
      },
    },
    as: {
      description:
        'Переопределяет HTML-тег при сохранении стилей варианта. Например, `variant="h2" as="div"` рендерит `<div>` со стилями h2.',
      control: 'text',
      table: {
        type: { summary: 'React.ElementType' },
      },
    },
    children: {
      description: 'Текстовое или React-содержимое.',
      control: 'text',
    },
    className: {
      description: 'Дополнительные CSS-классы.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Typography>

export const Default: Story = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример. Используй Controls внизу для изменения variant, as и содержимого.',
      },
    },
  },
  args: {
    variant: 'p',
    children: 'Это пример текстового блока с вариантом p.',
  },
}

export const AllVariants: Story = {
  name: 'Все варианты',
  parameters: {
    docs: {
      description: {
        story: 'Полный набор типографических вариантов от h1 до blockquote и code.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 p-6 max-w-2xl">
      <Typography variant="h1">Заголовок H1</Typography>
      <Typography variant="h2">Заголовок H2</Typography>
      <Typography variant="h3">Заголовок H3</Typography>
      <Typography variant="h4">Заголовок H4</Typography>
      <Typography variant="h5">Заголовок H5</Typography>
      <Typography variant="h6">Заголовок H6</Typography>
      <Typography variant="lead">
        Ведущий абзац — используется для вводного текста страниц и секций.
      </Typography>
      <Typography variant="p">
        Обычный абзац. Tailwind UI компоненты помогают быстро создавать интерфейсы.
      </Typography>
      <Typography variant="large">Крупный текст с полужирным начертанием.</Typography>
      <Typography variant="small">Небольшой вспомогательный текст.</Typography>
      <Typography variant="muted">Приглушённый текст для вторичной информации.</Typography>
      <Typography variant="blockquote">
        «Простота — это предпосылка надёжности.» — Э. Дейкстра
      </Typography>
      <Typography variant="p">
        Используйте{' '}
        <Typography variant="code" as="span">
          inline code
        </Typography>{' '}
        внутри текста.
      </Typography>
    </div>
  ),
}

export const Headings: Story = {
  name: 'Headings — заголовки h1–h6',
  parameters: {
    docs: {
      description: {
        story:
          'Все шесть уровней заголовков. Каждый использует `scroll-m-20` для корректного якорного скролла с фиксированной шапкой.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 p-6">
      {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map((v) => (
        <Typography key={v} variant={v}>
          {v.toUpperCase()} — {v === 'h1' ? 'Главный заголовок' : `Заголовок уровня ${v.slice(1)}`}
        </Typography>
      ))}
    </div>
  ),
}

export const Body: Story = {
  name: 'Body — текстовые стили',
  parameters: {
    docs: {
      description: {
        story:
          'Текстовые варианты для построения структурированного контента: `lead` для вводного абзаца, `p` для основного текста, `large`/`small`/`muted` для акцентов и вторичной информации.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 p-6 max-w-xl">
      <Typography variant="lead">
        Введение в компонент Typography. Этот текст задаёт тон всему разделу.
      </Typography>
      <Typography variant="p">
        Обычный абзац с нормальной высотой строки для удобного чтения длинных текстов.
      </Typography>
      <Typography variant="large">Акцентированный текст.</Typography>
      <Typography variant="small">Сноска или пометка небольшим шрифтом.</Typography>
      <Typography variant="muted">Вторичная информация приглушённого цвета.</Typography>
    </div>
  ),
}

export const Inline: Story = {
  name: 'Inline — code и blockquote',
  parameters: {
    docs: {
      description: {
        story:
          '`blockquote` — цитата с левой рамкой. `code` используется инлайново с `as="span"` внутри абзаца для форматирования команд и идентификаторов.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 p-6 max-w-xl">
      <Typography variant="blockquote">
        «Любой достаточно развитый код неотличим от магии.» — Артур Кларк
      </Typography>
      <Typography variant="p">
        Запустите команду{' '}
        <Typography variant="code" as="span">
          npm run check
        </Typography>{' '}
        перед коммитом, чтобы убедиться в корректности типов и форматирования.
      </Typography>
    </div>
  ),
}

export const AsOverride: Story = {
  name: 'As prop — переопределение тега',
  parameters: {
    docs: {
      description: {
        story:
          '`as` позволяет рендерить любой HTML-тег или компонент с нужными стилями варианта. Полезно при необходимости сохранить семантику, отличную от дефолтной.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 p-6">
      <Typography variant="h2" as="div">
        h2 визуально, но рендерится как div
      </Typography>
      <Typography variant="muted" as="span">
        muted span внутри блока
      </Typography>
    </div>
  ),
}
