import { tv, type VariantProps } from '@/lib/tv'

export const paginationRoot = tv({
  base: 'flex items-center justify-center',
})

export const paginationContent = tv({
  base: 'flex items-center gap-1',
})

export const paginationLink = tv({
  base: [
    'inline-flex items-center justify-center rounded-md border font-normal',
    'transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
  ],
  variants: {
    variant: {
      default:
        'border-default-200 text-default-700 hover:bg-default-100 focus-visible:ring-default-500',
      primary:
        'border-transparent text-default-700 hover:bg-primary-50 hover:text-primary-700 focus-visible:ring-primary-500',
    },
    size: {
      xs: 'h-7 min-w-7 px-1.5 text-xs',
      sm: 'h-8 min-w-8 px-2 text-sm',
      md: 'h-9 min-w-9 px-2.5 text-md',
      lg: 'h-10 min-w-10 px-3 text-lg',
      xl: 'h-11 min-w-11 px-4 text-xl',
    },
    isActive: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      isActive: true,
      variant: 'default',
      class: 'bg-default-900 text-white border-default-900 hover:bg-default-900 hover:text-white',
    },
    {
      isActive: true,
      variant: 'primary',
      class: 'bg-primary-600 text-white border-primary-600 hover:bg-primary-600 hover:text-white',
    },
  ],
  defaultVariants: {
    variant: 'default',
    size: 'md',
    isActive: false,
  },
})

export const paginationEllipsis = tv({
  base: 'inline-flex items-center justify-center text-default-400 select-none',
})

export type PaginationVariant = NonNullable<VariantProps<typeof paginationLink>['variant']>
export type PaginationSize = NonNullable<VariantProps<typeof paginationLink>['size']>
