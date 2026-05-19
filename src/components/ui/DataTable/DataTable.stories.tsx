import type { Meta, StoryObj } from '@storybook/react'

import { type ColumnDef, DataTable, createColumnHelper } from './DataTable'

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Таблица данных с сортировкой, фильтрацией и пагинацией на базе **TanStack Table**.

Принимает типизированные \`columns: ColumnDef<TData, TValue>[]\` и \`data: TData[]\`.
При передаче \`searchColumn\` показывает поле глобального поиска над таблицей.
Пагинация — по \`pageSize\` строк (по умолчанию 10), навигация через компонент Pagination.

Компонент ре-экспортирует \`createColumnHelper\` и тип \`ColumnDef\` для удобства потребителей.
        `,
      },
    },
  },
  argTypes: {
    columns: {
      description: 'Определения колонок таблицы. Создавай через `createColumnHelper<T>()`.',
      control: false,
      table: {
        type: { summary: 'ColumnDef<TData, TValue>[]' },
      },
    },
    data: {
      description: 'Массив данных для отображения.',
      control: false,
      table: {
        type: { summary: 'TData[]' },
      },
    },
    searchColumn: {
      description:
        'Ключ колонки для глобального поиска. При наличии показывает поле поиска над таблицей.',
      control: 'text',
      table: {
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' },
      },
    },
    pageSize: {
      description: 'Количество строк на одной странице.',
      control: 'number',
      table: {
        defaultValue: { summary: '10' },
        type: { summary: 'number' },
      },
    },
    className: {
      description: 'Дополнительные CSS-классы корневого контейнера.',
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof DataTable>

interface User {
  id: number
  name: string
  email: string
  role: string
  status: string
}

const columnHelper = createColumnHelper<User>()

const columns = [
  columnHelper.accessor('id', { header: 'ID', cell: (info) => info.getValue() }),
  columnHelper.accessor('name', { header: 'Имя', cell: (info) => info.getValue() }),
  columnHelper.accessor('email', { header: 'Email', cell: (info) => info.getValue() }),
  columnHelper.accessor('role', { header: 'Роль', cell: (info) => info.getValue() }),
  columnHelper.accessor('status', { header: 'Статус', cell: (info) => info.getValue() }),
] as unknown as ColumnDef<User>[]

const data: User[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `Пользователь ${String(i + 1)}`,
  email: `user${String(i + 1)}@example.com`,
  role: i % 3 === 0 ? 'Администратор' : i % 3 === 1 ? 'Редактор' : 'Пользователь',
  status: i % 2 === 0 ? 'Активен' : 'Неактивен',
}))

// ── Default ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default — базовая таблица',
  parameters: {
    docs: {
      description: {
        story:
          'Таблица без поиска с пагинацией по 10 строк. Показывает счётчик записей и кнопки навигации по страницам.',
      },
    },
  },
  render: () => <DataTable columns={columns} data={data} />,
}

// ── With search ───────────────────────────────────────────────────────────────

export const WithSearch: Story = {
  name: 'With Search — с поиском',
  parameters: {
    docs: {
      description: {
        story:
          '`searchColumn` активирует поле глобального поиска. Фильтрация применяется по всем колонкам, счётчик страниц обновляется динамически.',
      },
    },
  },
  render: () => <DataTable columns={columns} data={data} searchColumn="name" />,
}

// ── Custom page size ──────────────────────────────────────────────────────────

export const SmallPageSize: Story = {
  name: 'Custom pageSize — страница из 5 строк',
  parameters: {
    docs: {
      description: {
        story:
          '`pageSize={5}` уменьшает количество строк на странице. Удобно для компактных виджетов таблиц.',
      },
    },
  },
  render: () => <DataTable columns={columns} data={data} pageSize={5} />,
}

// ── Empty ─────────────────────────────────────────────────────────────────────

export const Empty: Story = {
  name: 'Empty — нет данных',
  parameters: {
    docs: {
      description: {
        story: 'При пустом массиве `data` таблица показывает строку «Нет данных.» на всю ширину.',
      },
    },
  },
  render: () => <DataTable columns={columns} data={[]} />,
}
