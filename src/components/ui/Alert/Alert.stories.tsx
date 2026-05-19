import type { Meta, StoryObj } from '@storybook/react'

import { AlertDescription, AlertRoot, AlertTitle } from './Alert'

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-7-4a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM9 9a.75.75 0 0 0 0 1.5h.253a.25.25 0 0 1 .244.304l-.459 2.066A1.75 1.75 0 0 0 10.747 15H11a.75.75 0 0 0 0-1.5h-.253a.25.25 0 0 1-.244-.304l.459-2.066A1.75 1.75 0 0 0 9.253 9H9Z"
      clipRule="evenodd"
    />
  </svg>
)

const meta: Meta<typeof AlertRoot> = {
  title: 'Components/Alert',
  component: AlertRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Составной компонент для информационных и статусных сообщений (role="alert").

**Состав:**
- \`AlertRoot\` — контейнер с рамкой и фоном, принимает \`variant\`
- \`AlertTitle\` — заголовок (\`<h5>\`), жирный шрифт
- \`AlertDescription\` — тело сообщения; вложенные \`<p>\` получают \`leading-relaxed\`

Если первый дочерний элемент \`AlertRoot\` — SVG-иконка, она позиционируется абсолютно (\`top-4 left-4\`, 16×16 px), а следующий sibling сдвигается вправо (\`pl-7\`) автоматически.

| variant | применение |
|---------|------------|
| \`default\` | нейтральные уведомления |
| \`info\` | информационные подсказки |
| \`success\` | подтверждение успешного действия |
| \`warning\` | предупреждение о потенциальной проблеме |
| \`danger\` | ошибки и критические состояния |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая схема алерта: фон, рамка и цвет текста/иконки.',
      control: 'select',
      options: ['default', 'info', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'AlertVariant' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для корневого элемента.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof AlertRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовый алерт',
  parameters: {
    docs: {
      description: {
        story:
          'Нейтральное информационное сообщение без иконки. Используй как базовый шаблон для уведомлений.',
      },
    },
  },
  render: () => (
    <AlertRoot>
      <AlertTitle>Заголовок</AlertTitle>
      <AlertDescription>Это стандартное информационное сообщение.</AlertDescription>
    </AlertRoot>
  ),
}

// ── All Variants ──────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Пять цветовых вариантов: `default` для нейтральных сообщений, `info` для подсказок, `success` для подтверждений, `warning` для предупреждений, `danger` для ошибок.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3">
      {(['default', 'info', 'success', 'warning', 'danger'] as const).map((v) => (
        <AlertRoot key={v} variant={v}>
          <AlertTitle className="capitalize">{v}</AlertTitle>
          <AlertDescription>Описание для варианта {v}.</AlertDescription>
        </AlertRoot>
      ))}
    </div>
  ),
}

// ── With Icon ─────────────────────────────────────────────────────────────────

export const WithIcon: Story = {
  name: 'With Icon — алерт с иконкой',
  parameters: {
    docs: {
      description: {
        story:
          'SVG-иконка как первый дочерний элемент автоматически позиционируется абсолютно, а следующий элемент получает отступ `pl-7`. Иконка окрашивается в цвет текущего варианта.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3">
      <AlertRoot variant="info">
        <InfoIcon />
        <AlertTitle>Информация</AlertTitle>
        <AlertDescription>Обновление системы запланировано на воскресенье.</AlertDescription>
      </AlertRoot>
      <AlertRoot variant="success">
        <InfoIcon />
        <AlertTitle>Успешно</AlertTitle>
        <AlertDescription>Ваш аккаунт успешно обновлён.</AlertDescription>
      </AlertRoot>
      <AlertRoot variant="danger">
        <InfoIcon />
        <AlertTitle>Ошибка</AlertTitle>
        <AlertDescription>Не удалось сохранить изменения. Попробуйте снова.</AlertDescription>
      </AlertRoot>
    </div>
  ),
}
