import { tv, type VariantProps } from '@/lib/tv'

export const switchRoot = tv({
  base: [
    'inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent',
    'bg-default-300 transition-colors duration-200',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
  variants: {
    variant: {
      default: 'data-[state=checked]:bg-default-800 focus-visible:ring-default-500',
      primary: 'data-[state=checked]:bg-primary-600 focus-visible:ring-primary-500',
      success: 'data-[state=checked]:bg-success-600 focus-visible:ring-success-500',
      warning: 'data-[state=checked]:bg-warning-500 focus-visible:ring-warning-500',
      danger: 'data-[state=checked]:bg-danger-600 focus-visible:ring-danger-500',
    },
    size: {
      xs: 'h-3 w-5',
      sm: 'h-4 w-7',
      md: 'h-5 w-9',
      lg: 'h-6 w-11',
      xl: 'h-7 w-14',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})

export const switchThumb = tv({
  base: [
    'pointer-events-none block rounded-full bg-white shadow-sm ring-0',
    'transition-transform duration-200',
  ],
  variants: {
    size: {
      xs: 'h-2 w-2 data-[state=checked]:translate-x-2 data-[state=unchecked]:translate-x-0',
      sm: 'h-3 w-3 data-[state=checked]:translate-x-3 data-[state=unchecked]:translate-x-0',
      md: 'h-4 w-4 data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0',
      lg: 'h-5 w-5 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0',
      xl: 'h-6 w-6 data-[state=checked]:translate-x-7 data-[state=unchecked]:translate-x-0',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type SwitchVariant = NonNullable<VariantProps<typeof switchRoot>['variant']>
export type SwitchSize = NonNullable<VariantProps<typeof switchRoot>['size']>
