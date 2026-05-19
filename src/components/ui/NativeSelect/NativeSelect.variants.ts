import { tv, type VariantProps } from '@/lib/tv'

export const nativeSelectWrapper = tv({
  base: 'relative inline-flex w-full',
})

export const nativeSelect = tv({
  base: [
    'w-full appearance-none rounded-md border bg-white pr-8 text-default-900 shadow-xs',
    'transition-[border-color_200ms] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-default-100',
  ],
  variants: {
    variant: {
      default: 'border-default-200 focus:border-default-200 focus-visible:ring-default-500',
      muted:
        'border-default-200 bg-default-50 text-default-500 focus:border-default-400 focus-visible:ring-default-400',
      info: 'border-info-300 focus:border-info-500 focus-visible:ring-info-500',
      success: 'border-success-300 focus:border-success-500 focus-visible:ring-success-500',
      warning: 'border-warning-300 focus:border-warning-500 focus-visible:ring-warning-500',
      danger: 'border-danger-300 focus:border-danger-500 focus-visible:ring-danger-500',
    },
    size: {
      xs: 'h-8 px-2 py-2 text-xs',
      sm: 'h-9 px-2.5 py-2 text-sm',
      md: 'h-10 px-3 py-2.5 text-md',
      lg: 'h-11 px-3 py-3 text-lg',
      xl: 'h-12 px-4 py-3 text-xl',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

export const nativeSelectIcon = tv({
  base: 'pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-default-400',
  variants: {
    size: {
      xs: 'h-3 w-3',
      sm: 'h-3.5 w-3.5',
      md: 'h-4 w-4',
      lg: 'h-4 w-4',
      xl: 'h-5 w-5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type NativeSelectVariant = NonNullable<VariantProps<typeof nativeSelect>['variant']>
export type NativeSelectSize = NonNullable<VariantProps<typeof nativeSelect>['size']>
