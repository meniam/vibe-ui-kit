import { tv, type VariantProps } from '@/lib/tv'

export const accordionRoot = tv({
  base: 'w-full',
})

export const accordionItem = tv({
  base: 'border-b border-default-200',
})

export const accordionTrigger = tv({
  base: [
    'flex flex-1 items-center justify-between py-4 text-sm font-medium text-left',
    'transition-all hover:underline',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-default-500 focus-visible:ring-offset-2',
    '[&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0 [&_svg]:text-default-500',
    '[&_svg]:transition-transform [&_svg]:duration-200',
    'data-[state=open]:[&_svg]:rotate-180',
  ],
})

export const accordionContent = tv({
  base: [
    'overflow-hidden text-sm',
    'data-[state=closed]:animate-accordion-up',
    'data-[state=open]:animate-accordion-down',
  ],
})

export const accordionContentInner = tv({
  base: 'pb-4 pt-0',
})
