import { tv, type VariantProps } from '@/lib/tv'

export const selectTrigger = tv({
  base: [
    'flex w-full items-center justify-between gap-2 rounded-md border bg-white text-default-900 shadow-xs',
    'transition-[border-color_200ms] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0',
    'disabled:cursor-not-allowed disabled:opacity-50',
    '[&>span]:truncate [&>span]:text-left',
    '[&_svg:last-child]:ml-auto [&_svg:last-child]:h-4 [&_svg:last-child]:w-4 [&_svg:last-child]:shrink-0 [&_svg:last-child]:text-default-400',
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

export const selectContent = tv({
  base: [
    'relative z-50 max-h-96 min-w-32 overflow-hidden rounded-md border border-default-200 bg-white text-default-900 shadow-lg',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    'data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2',
    'data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2',
  ],
})

export const selectViewport = tv({
  base: 'p-1',
})

export const selectItem = tv({
  base: [
    'relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm',
    'text-default-700 outline-none',
    'focus:bg-default-100 focus:text-default-900',
    'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
  ],
})

export const selectItemIndicator = tv({
  base: 'absolute left-2 flex h-3.5 w-3.5 items-center justify-center',
})

export const selectLabel = tv({
  base: 'py-1.5 pl-8 pr-2 text-xs font-semibold text-default-500',
})

export const selectSeparator = tv({
  base: '-mx-1 my-1 h-px bg-default-200',
})

export const selectScrollButton = tv({
  base: 'flex cursor-default items-center justify-center py-1 text-default-400',
})

export type SelectVariant = NonNullable<VariantProps<typeof selectTrigger>['variant']>
export type SelectSize = NonNullable<VariantProps<typeof selectTrigger>['size']>
