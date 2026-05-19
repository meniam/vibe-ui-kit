import { tv, type VariantProps } from '@/lib/tv'

export const tableRoot = tv({
  base: 'w-full caption-bottom text-sm',
})

export const tableHeader = tv({
  base: '[&_tr]:border-b [&_tr]:border-default-200',
})

export const tableBody = tv({
  base: '[&_tr:last-child]:border-0',
})

export const tableFooter = tv({
  base: 'border-t border-default-200 bg-default-50 font-medium [&_tr]:last:border-b-0',
})

export const tableRow = tv({
  base: 'border-b border-default-200 transition-colors hover:bg-default-50 data-[state=selected]:bg-default-100',
})

export const tableHead = tv({
  base: 'h-10 px-2 text-left align-middle font-medium text-default-500 [&:has([role=checkbox])]:pr-0',
})

export const tableCell = tv({
  base: 'p-2 align-middle [&:has([role=checkbox])]:pr-0',
})

export const tableCaption = tv({
  base: 'mt-4 text-sm text-default-500',
})
