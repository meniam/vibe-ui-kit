import { tv, type VariantProps } from '@/lib/tv'

export const carouselRoot = tv({
  base: 'relative',
})

export const carouselContent = tv({
  base: 'flex',
  variants: {
    orientation: {
      horizontal: '-ml-4',
      vertical: '-mt-4 flex-col',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

export const carouselItem = tv({
  base: 'min-w-0 shrink-0 grow-0 basis-full',
  variants: {
    orientation: {
      horizontal: 'pl-4',
      vertical: 'pt-4',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

export const carouselButton = tv({
  base: [
    'absolute h-8 w-8 rounded-full border border-default-200 bg-white shadow-sm',
    'inline-flex items-center justify-center',
    'hover:bg-default-50 disabled:opacity-50 disabled:cursor-not-allowed',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-default-500',
    '[&_svg]:h-4 [&_svg]:w-4',
  ],
  variants: {
    orientation: {
      horizontal: 'top-1/2 -translate-y-1/2',
      vertical: 'left-1/2 -translate-x-1/2',
    },
    direction: {
      previous: '',
      next: '',
    },
  },
  compoundVariants: [
    { orientation: 'horizontal', direction: 'previous', class: '-left-12' },
    { orientation: 'horizontal', direction: 'next', class: '-right-12' },
    { orientation: 'vertical', direction: 'previous', class: '-top-12' },
    { orientation: 'vertical', direction: 'next', class: '-bottom-12' },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    direction: 'previous',
  },
})
