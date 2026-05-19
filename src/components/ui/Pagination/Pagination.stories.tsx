import type { Meta, StoryObj } from '@storybook/react'

import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationRoot,
} from './Pagination'

const meta: Meta<typeof PaginationRoot> = {
  title: 'Components/Pagination',
  component: PaginationRoot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Компонент постраничной навигации на базе нативных HTML-элементов с поддержкой variant, size и состояния active.

**Составной API:**

| компонент | описание |
|-----------|----------|
| \`PaginationRoot\` | \`<nav aria-label="pagination">\` |
| \`PaginationContent\` | \`<ul>\` с flex-раскладкой |
| \`PaginationItem\` | \`<li>\` — обёртка для одного элемента |
| \`PaginationLink\` | \`<a>\` со стилями; \`isActive\` выделяет текущую страницу |
| \`PaginationPrevious\` | ссылка «Назад» со стрелкой влево |
| \`PaginationNext\` | ссылка «Далее» со стрелкой вправо |
| \`PaginationEllipsis\` | символ «…» для обозначения пропущенных страниц |

**variant** (default | primary) и **size** задаются на каждом \`PaginationLink\` / \`PaginationPrevious\` / \`PaginationNext\` независимо.
        `,
      },
    },
  },
  argTypes: {
    className: {
      description: 'Дополнительные CSS-классы для `<nav>` контейнера.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof PaginationRoot>

const pages = [1, 2, 3, 4, 5]

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовая пагинация',
  parameters: {
    docs: {
      description: {
        story:
          'Стандартная пагинация с кнопками Previous/Next и нумерованными страницами. `isActive` выделяет текущую страницу тёмным фоном.',
      },
    },
  },
  render: () => (
    <PaginationRoot>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        {pages.map((p) => (
          <PaginationItem key={p}>
            <PaginationLink href="#" isActive={p === 2}>
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  ),
}

// ── Ellipsis ──────────────────────────────────────────────────────────────────

export const WithEllipsis: Story = {
  name: 'Ellipsis — пропущенные страницы',
  parameters: {
    docs: {
      description: {
        story:
          '`PaginationEllipsis` («…») скрывает диапазоны страниц. Используй для пагинации с большим числом страниц: первая, …, текущая ±1, …, последняя.',
      },
    },
  },
  render: () => (
    <PaginationRoot>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            5
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">6</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">7</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">20</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  ),
}

// ── Primary ───────────────────────────────────────────────────────────────────

export const PrimaryVariant: Story = {
  name: 'Variant — primary',
  parameters: {
    docs: {
      description: {
        story:
          '`variant="primary"` убирает рамку у неактивных страниц и меняет активный фон на `primary-600`. Используй для акцентной пагинации.',
      },
    },
  },
  render: () => (
    <PaginationRoot>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" variant="primary" />
        </PaginationItem>
        {pages.map((p) => (
          <PaginationItem key={p}>
            <PaginationLink href="#" variant="primary" isActive={p === 3}>
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext href="#" variant="primary" />
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  ),
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'Sizes — все размеры',
  parameters: {
    docs: {
      description: {
        story:
          'Пять размеров: от `xs` (h-7) до `xl` (h-11). Размер задаётся на `PaginationLink`, `PaginationPrevious` и `PaginationNext`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <PaginationRoot key={s}>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" size={s} />
            </PaginationItem>
            {[1, 2, 3].map((p) => (
              <PaginationItem key={p}>
                <PaginationLink href="#" size={s} isActive={p === 2}>
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext href="#" size={s} />
            </PaginationItem>
          </PaginationContent>
        </PaginationRoot>
      ))}
    </div>
  ),
}
