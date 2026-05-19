# Table

Семантическая HTML-таблица с адаптивной горизонтальной прокруткой.

## Импорт

```tsx
import {
  Table, TableHeader, TableBody, TableFooter,
  TableRow, TableHead, TableCell, TableCaption
} from 'vibe-ui-kit'
```

## Базовое использование

```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Имя</TableHead>
      <TableHead>Статус</TableHead>
      <TableHead className="text-right">Сумма</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Иван Петров</TableCell>
      <TableCell><Badge variant="success">Активен</Badge></TableCell>
      <TableCell className="text-right">$250</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={2}>Итого</TableCell>
      <TableCell className="text-right">$500</TableCell>
    </TableRow>
  </TableFooter>
</Table>
```

## Компоненты

| Компонент | Элемент | Описание |
|-----------|---------|----------|
| `Table` | `<table>` + обёртка | Авто-обёртка с `overflow-auto` |
| `TableHeader` | `<thead>` | Заголовочная секция |
| `TableBody` | `<tbody>` | Тело таблицы |
| `TableFooter` | `<tfoot>` | Футер (итоги) |
| `TableRow` | `<tr>` | Строка с hover-эффектом |
| `TableHead` | `<th>` | Ячейка заголовка |
| `TableCell` | `<td>` | Ячейка данных |
| `TableCaption` | `<caption>` | Подпись таблицы |

## Особенности

- **Адаптивность**: Table автоматически оборачивается в `div` с `overflow-auto`
- **Hover**: `TableRow` подсвечивается при наведении
- **Selected**: `data-[state=selected]` для выделенных строк

## С выделенными строками

```tsx
<TableBody>
  {users.map(user => (
    <TableRow
      key={user.id}
      data-state={selectedId === user.id ? 'selected' : undefined}
      onClick={() => setSelectedId(user.id)}
      className="cursor-pointer"
    >
      <TableCell>{user.name}</TableCell>
      <TableCell>{user.email}</TableCell>
    </TableRow>
  ))}
</TableBody>
```

## С действиями

```tsx
<TableBody>
  <TableRow>
    <TableCell>Проект Alpha</TableCell>
    <TableCell>
      <div className="flex gap-2">
        <Button mode="utility" size="sm"><EditIcon /></Button>
        <Button mode="utility" size="sm" variant="danger"><TrashIcon /></Button>
      </div>
    </TableCell>
  </TableRow>
</TableBody>
```

## С Badge статусами

```tsx
<TableCell>
  <Badge
    variant={{
      active: 'success',
      pending: 'warning',
      archived: 'muted'
    }[order.status]}
  >
    {order.status}
  </Badge>
</TableCell>
```

## С сортировкой (вручную)

```tsx
<TableHead
  className="cursor-pointer"
  onClick={() => setSort(sort === 'asc' ? 'desc' : 'asc')}
>
  Имя {sort === 'asc' ? '↑' : '↓'}
</TableHead>
```

## С пустым состоянием

```tsx
<TableBody>
  {data.length === 0 ? (
    <TableRow>
      <TableCell colSpan={3} className="text-center py-8">
        <Empty description="Нет данных" />
      </TableCell>
    </TableRow>
  ) : (
    data.map(row => <TableRow key={row.id}>...</TableRow>)
  )}
</TableBody>
```

## С Checkbox для выбора

```tsx
<TableHeader>
  <TableRow>
    <TableHead className="w-10">
      <Checkbox
        checked={selectedAll}
        onCheckedChange={toggleAll}
      />
    </TableHead>
    <TableHead>Имя</TableHead>
  </TableRow>
</TableHeader>
<TableBody>
  {items.map(item => (
    <TableRow key={item.id}>
      <TableCell>
        <Checkbox
          checked={selected.has(item.id)}
          onCheckedChange={() => toggle(item.id)}
        />
      </TableCell>
      <TableCell>{item.name}</TableCell>
    </TableRow>
  ))}
</TableBody>
```

## DataTable

Для сложных таблиц с сортировкой, фильтрами, пагинацией:

```tsx
import { DataTable, createColumnHelper } from 'vibe-ui-kit'

const columnHelper = createColumnHelper<User>()

const columns = [
  columnHelper.accessor('name', {
    header: 'Имя',
  }),
  columnHelper.accessor('status', {
    header: 'Статус',
    cell: info => <Badge variant={info.getValue()}>{info.getValue()}</Badge>,
  }),
  columnHelper.display({
    id: 'actions',
    header: '',
    cell: info => (
      <Button mode="utility" size="sm"><EditIcon /></Button>
    ),
  }),
]

<DataTable data={users} columns={columns} />
```
