import { tv, type VariantProps } from '@/lib/tv'

export const scrollAreaRoot = tv({
  base: 'relative overflow-hidden',
})

export const scrollAreaViewport = tv({
  base: 'h-full w-full rounded-[inherit]',
})

export const scrollAreaScrollbar = tv({
  base: 'flex touch-none select-none transition-colors',
  variants: {
    orientation: {
      vertical: 'h-full w-2.5 border-l border-l-transparent p-[1px]',
      horizontal: 'h-2.5 flex-col border-t border-t-transparent p-[1px]',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
})

export const scrollAreaThumb = tv({
  base: 'relative flex-1 rounded-full bg-default-300',
})
