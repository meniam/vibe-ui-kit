import { tv, type VariantProps } from '@/lib/tv'

export const spinner = tv({
  base: 'animate-spin shrink-0',
  variants: {
    variant: {
      default: 'text-default-500',
      primary: 'text-primary-600',
      secondary: 'text-default-400',
      success: 'text-success-600',
      warning: 'text-warning-500',
      danger: 'text-danger-600',
      info: 'text-info-500',
      light: 'text-default-300',
      dark: 'text-default-800',
      muted: 'text-default-400',
    },
    size: {
      xs: 'h-3 w-3',
      sm: 'h-3.5 w-3.5',
      md: 'h-4 w-4',
      lg: 'h-5 w-5',
      xl: 'h-6 w-6',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type SpinnerVariant = NonNullable<VariantProps<typeof spinner>['variant']>
export type SpinnerSize = NonNullable<VariantProps<typeof spinner>['size']>
