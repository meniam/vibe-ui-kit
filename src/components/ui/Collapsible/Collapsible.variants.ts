import { tv, type VariantProps } from '@/lib/tv'

export const collapsibleContent = tv({
  base: [
    'overflow-hidden',
    'data-[state=closed]:animate-accordion-up',
    'data-[state=open]:animate-accordion-down',
  ],
})
