import { tv, type VariantProps } from '@/lib/tv'

export const comboboxTrigger = tv({
  base: [
    'flex w-full items-center justify-between rounded-md border border-default-200 bg-white text-sm',
    'transition-colors hover:bg-default-50',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-default-500 focus-visible:ring-offset-0',
    'disabled:cursor-not-allowed disabled:opacity-50',
    '[&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0 [&_svg]:text-default-400',
  ],
  variants: {
    size: {
      xs: 'h-8 px-2 py-2 text-xs',
      sm: 'h-9 px-2.5 py-2 text-sm',
      md: 'h-10 px-3 py-2.5 text-md',
      lg: 'h-11 px-3 py-3 text-lg',
      xl: 'h-12 px-4 py-3 text-xl',
    },
    hasValue: {
      true: 'text-default-900',
      false: 'text-default-400',
    },
  },
  defaultVariants: {
    size: 'md',
    hasValue: false,
  },
})

export type ComboboxSize = NonNullable<VariantProps<typeof comboboxTrigger>['size']>
