import { tv, type VariantProps } from '@/lib/tv'

export const fieldRoot = tv({
  base: 'flex flex-col gap-1.5',
})

export const fieldHelper = tv({
  base: 'text-xs',
  variants: {
    error: {
      true: 'text-danger-600',
      false: 'text-default-500',
    },
  },
  defaultVariants: {
    error: false,
  },
})
