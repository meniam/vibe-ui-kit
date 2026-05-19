import { tv, type VariantProps } from '@/lib/tv'

export const progressRoot = tv({
  base: 'relative w-full overflow-hidden rounded-full bg-default-200',
  variants: {
    size: {
      xs: 'h-1',
      sm: 'h-1.5',
      md: 'h-2.5',
      lg: 'h-4',
      xl: 'h-6',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export const progressIndicator = tv({
  base: 'h-full flex-1 rounded-full transition-all duration-300 ease-in-out',
  variants: {
    variant: {
      default: 'bg-default-800',
      primary: 'bg-primary-600',
      success: 'bg-success-600',
      warning: 'bg-warning-500',
      danger: 'bg-danger-600',
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
})

export type ProgressVariant = NonNullable<VariantProps<typeof progressIndicator>['variant']>
export type ProgressSize = NonNullable<VariantProps<typeof progressRoot>['size']>
