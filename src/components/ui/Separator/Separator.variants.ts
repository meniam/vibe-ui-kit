import { tv, type VariantProps } from '@/lib/tv'

export const separator = tv({
  base: 'shrink-0 bg-default-200',
  variants: {
    orientation: {
      horizontal: 'h-px w-full',
      vertical: 'h-full w-px',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})
