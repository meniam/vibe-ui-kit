import type { Meta, StoryObj } from '@storybook/react'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './Card'

import { Button } from '@/components/ui/Button'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Карточка-контейнер с составным API: заголовок, описание, тело и подвал.

**variant** определяет визуальный стиль рамки и тени. Компонент использует составной API — отдельные
подкомпоненты для каждой зоны карточки.

| Подкомпонент | Описание |
|---|---|
| \`Card\` | Корневой контейнер \`<div>\`, управляет стилем через \`variant\` |
| \`CardHeader\` | Верхний блок с отступами для Title и Description |
| \`CardTitle\` | Заголовок карточки \`<h3>\` |
| \`CardDescription\` | Вспомогательный текст \`<p>\` |
| \`CardContent\` | Основное тело карточки \`<div>\` |
| \`CardFooter\` | Нижний блок \`<div>\` для кнопок действий |
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Визуальный стиль рамки и тени карточки.',
      control: 'select',
      options: ['default', 'ghost', 'raised'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'CardVariant' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Card>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовая карточка',
  parameters: {
    docs: {
      description: {
        story: 'Карточка с заголовком и описанием без подвала. Подходит для информационных блоков.',
      },
    },
  },
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Заголовок карточки</CardTitle>
        <CardDescription>Краткое описание содержимого карточки.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-default-600">Основной контент карточки размещается здесь.</p>
      </CardContent>
    </Card>
  ),
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все стили',
  parameters: {
    docs: {
      description: {
        story:
          'Три стиля карточки: `default` — лёгкая тень, `ghost` — без рамки и тени (встраивается в фон), `raised` — акцентная тень для выделения карточки на странице.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      {(['default', 'ghost', 'raised'] as const).map((v) => (
        <Card key={v} variant={v}>
          <CardHeader>
            <CardTitle>{v}</CardTitle>
            <CardDescription>Вариант card={v}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-default-500">Содержимое</p>
          </CardContent>
        </Card>
      ))}
    </div>
  ),
}

// ── Full ──────────────────────────────────────────────────────────────────────

export const Full: Story = {
  name: 'Full — полная структура',
  parameters: {
    docs: {
      description: {
        story:
          'Карточка со всеми зонами: Header, Content и Footer с кнопками действий. Используй для форм, настроек и панелей управления.',
      },
    },
  },
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Управление проектом</CardTitle>
        <CardDescription>Настройки и параметры проекта.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-default-600">Последнее обновление: 3 минуты назад</p>
        <p className="text-sm text-default-600">Статус: Активен</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="primary" size="sm">
          Сохранить
        </Button>
        <Button variant="default" mode="outline" size="sm">
          Отмена
        </Button>
      </CardFooter>
    </Card>
  ),
}
