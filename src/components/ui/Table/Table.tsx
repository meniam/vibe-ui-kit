/**
 * Table — семантическая HTML-таблица с адаптивной прокруткой.
 *
 * Нет вариантов или размеров — стиль фиксирован.
 * Table автоматически оборачивается в div с overflow-auto для горизонтальной прокрутки.
 *
 * Составной API:
 *   Table — корневой <table>
 *   TableHeader — <thead>
 *   TableBody — <tbody>
 *   TableFooter — <tfoot>
 *   TableRow — <tr> с hover и selected-состоянием (data-[state=selected])
 *   TableHead — <th>
 *   TableCell — <td>
 *   TableCaption — <caption>
 *
 * @example
 *   <Table>
 *     <TableHeader>
 *       <TableRow>
 *         <TableHead>Имя</TableHead>
 *         <TableHead>Статус</TableHead>
 *       </TableRow>
 *     </TableHeader>
 *     <TableBody>
 *       <TableRow>
 *         <TableCell>Иван</TableCell>
 *         <TableCell>Активен</TableCell>
 *       </TableRow>
 *     </TableBody>
 *   </Table>
 */
import * as React from 'react'

import {
  tableBody,
  tableCaption,
  tableCell,
  tableFooter,
  tableHead,
  tableHeader,
  tableRoot,
  tableRow,
} from './Table.variants'

import { cn } from '@/lib/utils'

export type TableProps = React.HTMLAttributes<HTMLTableElement>

function Table({ className, ...props }: TableProps) {
  return (
    <div className="relative w-full overflow-auto">
      <table className={cn(tableRoot(), className)} {...props} />
    </div>
  )
}

Table.displayName = 'Table'

export type TableHeaderProps = React.HTMLAttributes<HTMLTableSectionElement>

function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead className={cn(tableHeader(), className)} {...props} />
}

TableHeader.displayName = 'TableHeader'

export type TableBodyProps = React.HTMLAttributes<HTMLTableSectionElement>

function TableBody({ className, ...props }: TableBodyProps) {
  return <tbody className={cn(tableBody(), className)} {...props} />
}

TableBody.displayName = 'TableBody'

export type TableFooterProps = React.HTMLAttributes<HTMLTableSectionElement>

function TableFooter({ className, ...props }: TableFooterProps) {
  return <tfoot className={cn(tableFooter(), className)} {...props} />
}

TableFooter.displayName = 'TableFooter'

export type TableRowProps = React.HTMLAttributes<HTMLTableRowElement>

function TableRow({ className, ...props }: TableRowProps) {
  return <tr className={cn(tableRow(), className)} {...props} />
}

TableRow.displayName = 'TableRow'

export type TableHeadProps = React.ThHTMLAttributes<HTMLTableCellElement>

function TableHead({ className, ...props }: TableHeadProps) {
  return <th className={cn(tableHead(), className)} {...props} />
}

TableHead.displayName = 'TableHead'

export type TableCellProps = React.TdHTMLAttributes<HTMLTableCellElement>

function TableCell({ className, ...props }: TableCellProps) {
  return <td className={cn(tableCell(), className)} {...props} />
}

TableCell.displayName = 'TableCell'

export type TableCaptionProps = React.HTMLAttributes<HTMLTableCaptionElement>

function TableCaption({ className, ...props }: TableCaptionProps) {
  return <caption className={cn(tableCaption(), className)} {...props} />
}

TableCaption.displayName = 'TableCaption'

export { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption }
