import { tv, type VariantProps } from '@/lib/tv'

export const checkboxRoot = tv({
  base: [
    'shrink-0 rounded border-2 bg-white',
    'transition-[background-color_150ms,border-color_150ms]',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'data-[state=checked]:text-white data-[state=indeterminate]:text-white',
  ],
  variants: {
    variant: {
      default:
        'border-default-300 focus-visible:ring-default-500 data-[state=checked]:bg-default-800 data-[state=checked]:border-default-800 data-[state=indeterminate]:bg-default-800 data-[state=indeterminate]:border-default-800',
      primary:
        'border-primary-300 focus-visible:ring-primary-500 data-[state=checked]:bg-primary-600 data-[state=checked]:border-primary-600 data-[state=indeterminate]:bg-primary-600 data-[state=indeterminate]:border-primary-600',
      success:
        'border-success-300 focus-visible:ring-success-500 data-[state=checked]:bg-success-600 data-[state=checked]:border-success-600 data-[state=indeterminate]:bg-success-600 data-[state=indeterminate]:border-success-600',
      warning:
        'border-warning-300 focus-visible:ring-warning-500 data-[state=checked]:bg-warning-500 data-[state=checked]:border-warning-500 data-[state=indeterminate]:bg-warning-500 data-[state=indeterminate]:border-warning-500',
      danger:
        'border-danger-300 focus-visible:ring-danger-500 data-[state=checked]:bg-danger-600 data-[state=checked]:border-danger-600 data-[state=indeterminate]:bg-danger-600 data-[state=indeterminate]:border-danger-600',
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

export const checkboxIndicator = tv({
  base: 'flex items-center justify-center text-current',
  variants: {
    size: {
      xs: '[&_svg]:h-2.5 [&_svg]:w-2.5',
      sm: '[&_svg]:h-3 [&_svg]:w-3',
      md: '[&_svg]:h-3.5 [&_svg]:w-3.5',
      lg: '[&_svg]:h-4 [&_svg]:w-4',
      xl: '[&_svg]:h-5 [&_svg]:w-5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type CheckboxVariant = NonNullable<VariantProps<typeof checkboxRoot>['variant']>
export type CheckboxSize = NonNullable<VariantProps<typeof checkboxRoot>['size']>
