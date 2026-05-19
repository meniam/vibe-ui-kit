import type { Meta, StoryObj } from '@storybook/react'

import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectRoot,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './Select'

const meta: Meta<typeof SelectTrigger> = {
  title: 'Components/Select',
  component: SelectTrigger,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Выпадающий список (на основе Radix UI Select) с поддержкой цветовых вариантов и размеров.

Составной API:

| компонент | описание |
|-----------|----------|
| \`SelectRoot\` | корневой контейнер; управляет состоянием открытия и значением |
| \`SelectTrigger\` | кнопка-открывалка с иконкой шеврона; принимает \`variant\` и \`size\` |
| \`SelectContent\` | выпадающая панель с опциями; рендерится через Portal |
| \`SelectItem\` | пункт списка; отмечается галочкой при выборе |
| \`SelectLabel\` | заголовок группы опций (не интерактивен) |
| \`SelectSeparator\` | горизонтальный разделитель внутри списка |
| \`SelectGroup\` | семантическая группа пунктов |
| \`SelectValue\` | отображает текущее выбранное значение или \`placeholder\` |

Вариант и размер задаются только на \`SelectTrigger\`.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: 'Цветовая палитра триггера — выражает семантический статус поля.',
      control: 'select',
      options: ['default', 'muted', 'info', 'success', 'warning', 'danger'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'SelectVariant' },
      },
    },
    size: {
      description: 'Размер триггера — высота и паддинг.',
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'SelectSize' },
      },
    },
    disabled: {
      description: 'Отключает весь выпадающий список.',
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы для триггера (например, для задания ширины).',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof SelectTrigger>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовый пример',
  parameters: {
    docs: {
      description: {
        story:
          'Базовый Select с тремя пунктами и placeholder. Используй в формах для выбора из короткого фиксированного списка.',
      },
    },
  },
  render: () => (
    <SelectRoot>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Выберите..." />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="react">React</SelectItem>
        <SelectItem value="vue">Vue</SelectItem>
        <SelectItem value="angular">Angular</SelectItem>
      </SelectContent>
    </SelectRoot>
  ),
}

// ── Variants ──────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'Variants — все цвета',
  parameters: {
    docs: {
      description: {
        story:
          'Шесть вариантов триггера: `default` — нейтральный, `muted` — на сером фоне, `danger` / `warning` — для полей с ошибкой/предупреждением, `success` / `info` — для подтверждений.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-48">
      {(['default', 'muted', 'info', 'success', 'warning', 'danger'] as const).map((v) => (
        <SelectRoot key={v}>
          <SelectTrigger variant={v}>
            <SelectValue placeholder={v} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
          </SelectContent>
        </SelectRoot>
      ))}
    </div>
  ),
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров триггера — от `xs` (h-8) до `xl` (h-12). Выбирай в соответствии с остальными полями формы.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3 w-48">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <SelectRoot key={s}>
          <SelectTrigger size={s}>
            <SelectValue placeholder={`size=${s}`} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
          </SelectContent>
        </SelectRoot>
      ))}
    </div>
  ),
}

// ── With Groups ───────────────────────────────────────────────────────────────

export const WithGroups: Story = {
  name: 'С группами — SelectGroup и SelectLabel',
  parameters: {
    docs: {
      description: {
        story:
          'Группировка пунктов с заголовками и разделителем. Используй для длинных списков с логическими категориями — например, языки по типу или страны по региону.',
      },
    },
  },
  render: () => (
    <SelectRoot>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Выберите фреймворк..." />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Frontend</SelectLabel>
          <SelectItem value="react">React</SelectItem>
          <SelectItem value="vue">Vue</SelectItem>
          <SelectItem value="angular">Angular</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Backend</SelectLabel>
          <SelectItem value="express">Express</SelectItem>
          <SelectItem value="fastify">Fastify</SelectItem>
          <SelectItem value="nestjs">NestJS</SelectItem>
        </SelectGroup>
      </SelectContent>
    </SelectRoot>
  ),
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State — disabled',
  parameters: {
    docs: {
      description: {
        story:
          '`disabled` передаётся на SelectRoot и блокирует весь компонент: триггер недоступен, opacity снижается до 50%.',
      },
    },
  },
  render: () => (
    <SelectRoot disabled>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Недоступно" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
      </SelectContent>
    </SelectRoot>
  ),
}
