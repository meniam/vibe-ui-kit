/**
 * DataTable — таблица данных с сортировкой, фильтрацией и пагинацией на базе TanStack Table.
 *
 * Принимает типизированные `columns: ColumnDef<TData, TValue>[]` и `data: TData[]`.
 * При передаче `searchColumn` показывает поле глобального поиска над таблицей.
 * Пагинация — по `pageSize` строк (Default: 10), навигация через компонент Pagination.
 * Также ре-экспортирует `createColumnHelper` и тип `ColumnDef` для удобства потребителей.
 *
 * @example
 *   const columns = createColumnHelper<User>()
 *   const cols = [
 *     columns.accessor('name', { header: 'Имя' }),
 *     columns.accessor('email', { header: 'Email' }),
 *   ]
 *   <DataTable columns={cols} data={users} searchColumn="name" pageSize={20} />
 */
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  createColumnHelper,
} from '@tanstack/react-table'
import * as React from 'react'

import { dataTablePagination, dataTableRoot, dataTableToolbar } from './DataTable.variants'

import {
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationRoot,
} from '@/components/ui/Pagination'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/Table'
import { cn } from '@/lib/utils'

export interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  searchColumn?: string
  pageSize?: number
  className?: string
}

function DataTable<TData, TValue>({
  columns,
  data,
  searchColumn,
  pageSize = 10,
  className,
}: DataTableProps<TData, TValue>) {
  const [globalFilter, setGlobalFilter] = React.useState('')

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    initialState: { pagination: { pageSize } },
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
  })

  const { pageIndex, pageSize: ps } = table.getState().pagination
  const totalRows = table.getFilteredRowModel().rows.length
  const from = pageIndex * ps + 1
  const to = Math.min((pageIndex + 1) * ps, totalRows)

  return (
    <div className={cn(dataTableRoot(), className)}>
      {searchColumn !== undefined && (
        <div className={cn(dataTableToolbar())}>
          <input
            placeholder="Поиск..."
            value={globalFilter}
            onChange={(e) => {
              setGlobalFilter(e.target.value)
            }}
            className="h-9 w-64 rounded-md border border-default-200 px-3 text-sm outline-none focus:ring-2 focus:ring-default-500"
          />
        </div>
      )}
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-default-500">
                Нет данных.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className={cn(dataTablePagination())}>
        <span>
          {totalRows > 0 ? `${String(from)}–${String(to)} из ${String(totalRows)}` : '0 записей'}
        </span>
        <PaginationRoot>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  table.previousPage()
                }}
                aria-disabled={!table.getCanPreviousPage()}
                size="sm"
                label="Назад"
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink
                href="#"
                isActive
                size="sm"
                onClick={(e) => {
                  e.preventDefault()
                }}
              >
                {pageIndex + 1}
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  table.nextPage()
                }}
                aria-disabled={!table.getCanNextPage()}
                size="sm"
                label="Далее"
              />
            </PaginationItem>
          </PaginationContent>
        </PaginationRoot>
      </div>
    </div>
  )
}

DataTable.displayName = 'DataTable'

export { DataTable, createColumnHelper }
export type { ColumnDef }
