import { tv, type VariantProps } from '@/lib/tv'

export const sliderRoot = tv({
  base: 'relative flex w-full touch-none select-none items-center',
  variants: {
    size: {
      xs: 'h-3',
      sm: 'h-4',
      md: 'h-5',
      lg: 'h-6',
      xl: 'h-7',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export const sliderTrack = tv({
  base: 'relative w-full grow overflow-hidden rounded-full bg-default-200',
  variants: {
    size: {
      xs: 'h-0.5',
      sm: 'h-1',
      md: 'h-1.5',
      lg: 'h-2',
      xl: 'h-3',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export const sliderRange = tv({
  base: 'absolute h-full',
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

export const sliderThumb = tv({
  base: [
    'block rounded-full border-2 bg-white shadow',
    'ring-offset-white transition-colors',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  variants: {
    variant: {
      default: 'border-default-800 focus-visible:ring-default-500',
      primary: 'border-primary-600 focus-visible:ring-primary-500',
      success: 'border-success-600 focus-visible:ring-success-500',
      warning: 'border-warning-500 focus-visible:ring-warning-500',
      danger: 'border-danger-600 focus-visible:ring-danger-500',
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
    variant: 'primary',
    size: 'md',
  },
})

export type SliderVariant = NonNullable<VariantProps<typeof sliderRange>['variant']>
export type SliderSize = NonNullable<VariantProps<typeof sliderRoot>['size']>
