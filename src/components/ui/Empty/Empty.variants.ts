import { tv, type VariantProps } from '@/lib/tv'

export const emptyRoot = tv({
  base: 'flex flex-col items-center justify-center text-center',
  variants: {
    size: {
      xs: 'gap-1.5 py-4 px-3',
      sm: 'gap-2 py-6 px-4',
      md: 'gap-3 py-10 px-6',
      lg: 'gap-4 py-16 px-8',
      xl: 'gap-5 py-20 px-10',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export const emptyIcon = tv({
  base: 'text-default-300',
  variants: {
    size: {
      xs: '[&_svg]:h-6 [&_svg]:w-6',
      sm: '[&_svg]:h-8 [&_svg]:w-8',
      md: '[&_svg]:h-12 [&_svg]:w-12',
      lg: '[&_svg]:h-16 [&_svg]:w-16',
      xl: '[&_svg]:h-20 [&_svg]:w-20',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export const emptyTitle = tv({
  base: 'font-semibold text-default-700',
  variants: {
    size: {
      xs: 'text-xs',
      sm: 'text-sm',
      md: 'text-md',
      lg: 'text-lg',
      xl: 'text-xl',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export const emptyDescription = tv({
  base: 'text-default-500 max-w-sm',
  variants: {
    size: {
      xs: 'text-xs',
      sm: 'text-sm',
      md: 'text-md',
      lg: 'text-lg',
      xl: 'text-xl',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type EmptySize = NonNullable<VariantProps<typeof emptyRoot>['size']>
