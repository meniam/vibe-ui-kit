import type { Meta, StoryObj } from '@storybook/react'

import {
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbRoot,
  BreadcrumbSeparator,
} from './Breadcrumb'

const meta: Meta<typeof BreadcrumbRoot> = {
  title: 'Components/Breadcrumb',
  component: BreadcrumbRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Навигационная цепочка («хлебные крошки»). Рендерится как \`<nav aria-label="breadcrumb">\`.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`BreadcrumbRoot\` | корневой \`<nav>\` с \`aria-label\` |
| \`BreadcrumbList\` | список-обёртка \`<ol>\` |
| \`BreadcrumbItem\` | элемент списка \`<li>\` |
| \`BreadcrumbLink\` | ссылка-шаг \`<a>\` с hover-эффектом |
| \`BreadcrumbPage\` | текущая страница \`<span>\` с \`aria-current="page"\` |
| \`BreadcrumbSeparator\` | разделитель (›); принимает \`children\` для замены символа |
| \`BreadcrumbEllipsis\` | заглушка «…» для скрытых промежуточных шагов |

Variant / mode / size не предусмотрены — стиль фиксирован.
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof BreadcrumbRoot>

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовая цепочка',
  parameters: {
    docs: {
      description: {
        story:
          'Трёхуровневая навигация: главная → раздел → текущая страница. Стандартный шаблон для большинства страниц приложения.',
      },
    },
  },
  render: () => (
    <BreadcrumbRoot>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Главная</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/products">Продукты</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Текущая страница</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </BreadcrumbRoot>
  ),
}

// ── Custom Separator ──────────────────────────────────────────────────────────

export const WithCustomSeparator: Story = {
  name: 'Custom Separator — нестандартный разделитель',
  parameters: {
    docs: {
      description: {
        story:
          'Замена стандартного шеврона на произвольный символ. `BreadcrumbSeparator` принимает `children` — передай строку или JSX для кастомизации.',
      },
    },
  },
  render: () => (
    <BreadcrumbRoot>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Главная</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">Документация</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Компоненты</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </BreadcrumbRoot>
  ),
}

// ── With Ellipsis ─────────────────────────────────────────────────────────────

export const WithEllipsis: Story = {
  name: 'With Ellipsis — скрытые шаги',
  parameters: {
    docs: {
      description: {
        story:
          '`BreadcrumbEllipsis` показывает «…» для скрытых промежуточных уровней. Используй для глубоких иерархий, чтобы не перегружать навигацию.',
      },
    },
  },
  render: () => (
    <BreadcrumbRoot>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Главная</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbEllipsis />
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Компоненты</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </BreadcrumbRoot>
  ),
}

// ── Single Level ──────────────────────────────────────────────────────────────

export const SingleLevel: Story = {
  name: 'Single Level — двухуровневая цепочка',
  parameters: {
    docs: {
      description: {
        story:
          'Минимальная двухуровневая цепочка: главная → текущая страница. Подходит для разделов верхнего уровня.',
      },
    },
  },
  render: () => (
    <BreadcrumbRoot>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Главная</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>О нас</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </BreadcrumbRoot>
  ),
}
