# Table

Набор семантических компонентов для построения таблиц: `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`. Обёртка автоматически добавляет горизонтальный скролл.

---

## Использование

```tsx
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from 'vibe-ui-kit'

// Базовая таблица
<Table>
  <TableCaption>Список пользователей</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Имя</TableHead>
      <TableHead>Email</TableHead>
      <TableHead>Роль</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Иван Иванов</TableCell>
      <TableCell>ivan@example.com</TableCell>
      <TableCell>Администратор</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>Мария Петрова</TableCell>
      <TableCell>maria@example.com</TableCell>
      <TableCell>Редактор</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={2}>Итого</TableCell>
      <TableCell>2 пользователя</TableCell>
    </TableRow>
  </TableFooter>
</Table>

// Выделение строки (data-[state=selected])
<TableRow data-state="selected">
  <TableCell>...</TableCell>
</TableRow>
```

---

## Пропсы

Каждый компонент принимает стандартные HTML-атрибуты соответствующего элемента и `className`.

| Компонент        | HTML-элемент | Базовые атрибуты                                |
| ---------------- | ------------ | ----------------------------------------------- |
| `Table`          | `<table>`    | `HTMLAttributes<HTMLTableElement>`              |
| `TableHeader`    | `<thead>`    | `HTMLAttributes<HTMLTableSectionElement>`       |
| `TableBody`      | `<tbody>`    | `HTMLAttributes<HTMLTableSectionElement>`       |
| `TableFooter`    | `<tfoot>`    | `HTMLAttributes<HTMLTableSectionElement>`       |
| `TableRow`       | `<tr>`       | `HTMLAttributes<HTMLTableRowElement>`           |
| `TableHead`      | `<th>`       | `ThHTMLAttributes<HTMLTableCellElement>`        |
| `TableCell`      | `<td>`       | `TdHTMLAttributes<HTMLTableCellElement>`        |
| `TableCaption`   | `<caption>`  | `HTMLAttributes<HTMLTableCaptionElement>`       |

---

## Стили по умолчанию

| Компонент      | Ключевые классы                                              |
| -------------- | ------------------------------------------------------------ |
| `Table`        | `w-full caption-bottom text-sm`, обёрнут в `overflow-auto`  |
| `TableHeader`  | Нижняя граница у строк `border-default-200`                 |
| `TableBody`    | Последняя строка без нижней границы                         |
| `TableFooter`  | `bg-default-50`, верхняя граница                            |
| `TableRow`     | Нижняя граница, `hover:bg-default-50`, `selected:bg-default-100` |
| `TableHead`    | `h-10 px-2`, текст `text-default-500 font-medium`           |
| `TableCell`    | `p-2 align-middle`                                          |
| `TableCaption` | `mt-4 text-sm text-default-500`                             |

---

## Экспорты

```ts
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from 'vibe-ui-kit'

import type {
  TableProps,
  TableHeaderProps,
  TableBodyProps,
  TableFooterProps,
  TableRowProps,
  TableHeadProps,
  TableCellProps,
  TableCaptionProps,
} from 'vibe-ui-kit'

// tv()-конфиги для расширения
import {
  tableRoot,
  tableHeader,
  tableBody,
  tableFooter,
  tableRow,
  tableHead,
  tableCell,
  tableCaption,
} from 'vibe-ui-kit'
```

---

## Смотрите также

- [../props.md](../props.md) — variant, mode, size, disabled, icons
- [../colors.md](../colors.md) — цветовая палитра
- `src/components/ui/Table/Table.tsx` — реализация
