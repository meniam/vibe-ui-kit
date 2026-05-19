import { tv, type VariantProps } from '@/lib/tv'

export const kbd = tv({
  base: [
    'inline-flex items-center justify-center font-mono font-medium',
    'rounded border border-default-300 bg-default-50 text-default-700',
    'shadow-[inset_0_-1px_0_0_theme(colors.default[200])]',
  ],
  variants: {
    size: {
      xs: 'h-4 min-w-4 px-1 text-xs leading-none',
      sm: 'h-5 min-w-5 px-1.5 text-sm leading-none',
      md: 'h-6 min-w-6 px-1.5 text-md leading-none',
      lg: 'h-7 min-w-7 px-2 text-lg leading-none',
      xl: 'h-8 min-w-8 px-2.5 text-xl leading-none',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
})

export type KbdSize = NonNullable<VariantProps<typeof kbd>['size']>
