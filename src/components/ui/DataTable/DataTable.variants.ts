import { tv, type VariantProps } from '@/lib/tv'

export const dataTableRoot = tv({
  base: 'w-full space-y-4',
})

export const dataTableToolbar = tv({
  base: 'flex items-center gap-2',
})

export const dataTablePagination = tv({
  base: 'flex items-center justify-between text-sm text-default-500',
})
