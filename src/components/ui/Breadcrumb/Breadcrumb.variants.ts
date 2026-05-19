import { tv, type VariantProps } from '@/lib/tv'

export const breadcrumbRoot = tv({
  base: '',
})

export const breadcrumbList = tv({
  base: 'flex flex-wrap items-center gap-1.5 break-words text-sm text-default-500',
})

export const breadcrumbItem = tv({
  base: 'inline-flex items-center gap-1.5',
})

export const breadcrumbLink = tv({
  base: 'text-default-500 hover:text-default-900 transition-colors',
})

export const breadcrumbPage = tv({
  base: 'font-medium text-default-900 pointer-events-none',
})

export const breadcrumbSeparator = tv({
  base: 'text-default-400 [&>svg]:w-3.5 [&>svg]:h-3.5',
})

export const breadcrumbEllipsis = tv({
  base: 'flex h-9 w-9 items-center justify-center text-default-400',
})
