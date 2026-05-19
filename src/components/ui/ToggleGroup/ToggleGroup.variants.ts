import { tv, type VariantProps } from '@/lib/tv'

export const toggleGroupRoot = tv({
  base: 'inline-flex items-center gap-px rounded-md border border-default-200 bg-default-50 p-0.5',
  variants: {
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

export const toggleGroupItem = tv({
  base: [
    'inline-flex items-center justify-center font-normal rounded-sm border-0',
    'transition-[background-color_200ms]',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 focus-visible:ring-inset',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    '[&_[data-icon]]:w-4 [&_[data-icon]]:h-4 [&_[data-icon]]:shrink-0 [&_[data-icon]]:pointer-events-none',
    // unpressed
    'text-default-600 bg-transparent hover:bg-default-200',
    // pressed
    'data-[state=on]:bg-white data-[state=on]:text-default-900 data-[state=on]:shadow-sm',
  ],
  variants: {
    size: {
      xs: 'h-7 px-2 text-xs leading-none',
      sm: 'h-8 px-2.5 text-sm leading-none',
      md: 'h-9 px-3 text-md leading-none',
      lg: 'h-10 px-3 text-lg leading-none',
      xl: 'h-11 px-4 text-xl leading-none',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type ToggleGroupSize = NonNullable<VariantProps<typeof toggleGroupItem>['size']>
