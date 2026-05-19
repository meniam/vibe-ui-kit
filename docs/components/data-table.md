# DataTable

Таблица данных с сортировкой, глобальным поиском и пагинацией. Построена на `@tanstack/react-table` v8 и использует компоненты `Table` и `Pagination`.

---

## Использование

```tsx
import { DataTable, createColumnHelper } from 'vibe-ui-kit'
import type { ColumnDef } from 'vibe-ui-kit'

interface User {
  id: number
  name: string
  email: string
  role: string
}

const columnHelper = createColumnHelper<User>()

const columns: ColumnDef<User, string>[] = [
  columnHelper.accessor('name', { header: 'Имя' }),
  columnHelper.accessor('email', { header: 'Email' }),
  columnHelper.accessor('role', { header: 'Роль' }),
]

const data: User[] = [
  { id: 1, name: 'Иван', email: 'ivan@example.com', role: 'Admin' },
  { id: 2, name: 'Мария', email: 'maria@example.com', role: 'User' },
]

// Базовое
<DataTable columns={columns} data={data} />

// С поиском
<DataTable columns={columns} data={data} searchColumn="name" />

// Кастомный pageSize
<DataTable columns={columns} data={data} pageSize={20} />
```

```tsx
// Колонка с кастомным рендером
const columns = [
  columnHelper.accessor('name', { header: 'Имя' }),
  columnHelper.display({
    id: 'actions',
    header: 'Действия',
    cell: ({ row }) => (
      <Button size="sm" variant="danger" mode="ghost" onClick={() => deleteUser(row.original.id)}>
        Удалить
      </Button>
    ),
  }),
]
```

---

## Пропсы

| Проп           | Тип                          | По умолчанию | Описание                                           |
| -------------- | ---------------------------- | ------------ | -------------------------------------------------- |
| `columns`      | `ColumnDef<TData, TValue>[]` | —            | Определения колонок TanStack Table                 |
| `data`         | `TData[]`                    | —            | Массив данных                                      |
| `searchColumn` | `string`                     | —            | Любая строка — включает глобальный поиск над таблицей |
| `pageSize`     | `number`                     | `10`         | Количество строк на странице                       |
| `className`    | `string`                     | —            | Дополнительные классы на корневом `<div>`          |

---

## Поиск

При передаче `searchColumn` (значение не важно — достаточно передать любую строку) над таблицей появляется поле ввода, фильтрующее все колонки через `globalFilter` TanStack Table.

---

## Пагинация

Компонент отображает счётчик `от–до из N` и кнопки «Назад» / «Далее» через `Pagination`. Страница сбрасывается при изменении фильтра.

---

## Экспорты

```ts
import { DataTable, createColumnHelper } from 'vibe-ui-kit'
import type { DataTableProps, ColumnDef } from 'vibe-ui-kit'
```

`createColumnHelper` и `ColumnDef` реэкспортируются из `@tanstack/react-table` для удобства — дополнительная зависимость не нужна.

---

## Смотрите также

- `src/components/ui/Table/` — базовые компоненты таблицы
- `src/components/ui/Pagination/` — компоненты пагинации
