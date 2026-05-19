import { tv, type VariantProps } from '@/lib/tv'

export const navigationMenuRoot = tv({
  base: 'relative z-10 flex max-w-max flex-1 items-center justify-center',
})

export const navigationMenuList = tv({
  base: 'group flex flex-1 list-none items-center justify-center space-x-1',
})

export const navigationMenuTrigger = tv({
  base: [
    'group inline-flex h-9 w-max items-center justify-center rounded-md px-3 py-2',
    'bg-white text-sm font-normal',
    'transition-colors hover:bg-default-100 hover:text-default-900',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-default-500 focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'data-[active]:bg-default-100 data-[state=open]:bg-default-100',
    '[&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:ml-1 [&_svg]:shrink-0',
    '[&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:group-data-[state=open]:rotate-180',
  ],
})

export const navigationMenuContent = tv({
  base: [
    'absolute left-0 top-0 w-full',
    'data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out',
    'data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out',
    'data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52',
    'data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52',
    'md:absolute md:w-auto',
  ],
})

export const navigationMenuLink = tv({
  base: [
    'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none',
    'transition-colors hover:bg-default-100 hover:text-default-900',
    'focus:bg-default-100 focus:text-default-900',
  ],
})

export const navigationMenuViewport = tv({
  base: [
    'relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border border-default-200 bg-white shadow-lg',
    'origin-[top_center]',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90',
    'md:w-[var(--radix-navigation-menu-viewport-width)]',
  ],
})

export const navigationMenuIndicator = tv({
  base: [
    'top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden',
    'data-[state=visible]:animate-in data-[state=hidden]:animate-out',
    'data-[state=hidden]:fade-out data-[state=visible]:fade-in',
  ],
})
