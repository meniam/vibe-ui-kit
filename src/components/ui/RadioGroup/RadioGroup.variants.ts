import { tv, type VariantProps } from '@/lib/tv'

export const radioGroupRoot = tv({
  base: 'flex flex-col gap-2',
  variants: {
    orientation: {
      vertical: 'flex-col',
      horizontal: 'flex-row flex-wrap',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
})

export const radioGroupItem = tv({
  base: [
    'aspect-square rounded-full border-2 bg-white',
    'transition-[background-color_150ms,border-color_150ms]',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
  variants: {
    variant: {
      default:
        'border-default-300 focus-visible:ring-default-500 data-[state=checked]:border-default-800',
      primary:
        'border-primary-300 focus-visible:ring-primary-500 data-[state=checked]:border-primary-600',
      success:
        'border-success-300 focus-visible:ring-success-500 data-[state=checked]:border-success-600',
      warning:
        'border-warning-300 focus-visible:ring-warning-500 data-[state=checked]:border-warning-500',
      danger:
        'border-danger-300 focus-visible:ring-danger-500 data-[state=checked]:border-danger-600',
    },
    size: {
      xs: 'h-3 w-3',
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
      xl: 'h-7 w-7',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})

export const radioGroupIndicator = tv({
  base: 'flex items-center justify-center',
  variants: {
    variant: {
      default: '[&_span]:bg-default-800',
      primary: '[&_span]:bg-primary-600',
      success: '[&_span]:bg-success-600',
      warning: '[&_span]:bg-warning-500',
      danger: '[&_span]:bg-danger-600',
    },
    size: {
      xs: '[&_span]:h-1 [&_span]:w-1',
      sm: '[&_span]:h-1.5 [&_span]:w-1.5',
      md: '[&_span]:h-2 [&_span]:w-2',
      lg: '[&_span]:h-2.5 [&_span]:w-2.5',
      xl: '[&_span]:h-3 [&_span]:w-3',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})

export type RadioGroupVariant = NonNullable<VariantProps<typeof radioGroupItem>['variant']>
export type RadioGroupSize = NonNullable<VariantProps<typeof radioGroupItem>['size']>
