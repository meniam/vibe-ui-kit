import { tv, type VariantProps } from '@/lib/tv'

export const menubarRoot = tv({
  base: 'flex h-10 items-center gap-1 rounded-md border border-default-200 bg-white px-1',
})

export const menubarTrigger = tv({
  base: [
    'flex cursor-default select-none items-center rounded-sm px-3 py-1.5 text-sm font-normal outline-none',
    'focus:bg-default-100 focus:text-default-900',
    'data-[state=open]:bg-default-100 data-[state=open]:text-default-900',
  ],
})

export const menubarContent = tv({
  base: [
    'z-50 min-w-48 overflow-hidden rounded-md border border-default-200 bg-white p-1 shadow-md',
    'data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2',
    'data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
  ],
})

export const menubarItem = tv({
  base: [
    'relative flex cursor-default select-none items-center gap-1.5 rounded-sm px-1.5 py-1 text-sm outline-none',
    'focus:bg-default-100 focus:text-default-900',
    'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
  ],
  variants: {
    inset: {
      true: 'pl-7',
      false: '',
    },
    variant: {
      default: '',
      destructive: 'text-danger-600 focus:bg-danger-50 focus:text-danger-700',
    },
  },
  defaultVariants: {
    inset: false,
    variant: 'default',
  },
})

export const menubarCheckboxItem = tv({
  base: [
    'relative flex cursor-default select-none items-center rounded-sm py-1 pl-1.5 pr-8 text-sm outline-none',
    'focus:bg-default-100 focus:text-default-900',
    'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
  ],
})

export const menubarRadioItem = tv({
  base: [
    'relative flex cursor-default select-none items-center rounded-sm py-1 pl-1.5 pr-8 text-sm outline-none',
    'focus:bg-default-100 focus:text-default-900',
    'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
  ],
})

export const menubarItemIndicator = tv({
  base: 'absolute right-2 flex h-3.5 w-3.5 items-center justify-center',
})

export const menubarSubTrigger = tv({
  base: [
    'flex cursor-default select-none items-center gap-1.5 rounded-sm px-1.5 py-1 text-sm outline-none',
    'focus:bg-default-100',
    'data-[state=open]:bg-default-100',
    '[&_svg:last-child]:ml-auto [&_svg:last-child]:h-3.5 [&_svg:last-child]:w-3.5',
  ],
  variants: {
    inset: {
      true: 'pl-7',
      false: '',
    },
  },
  defaultVariants: {
    inset: false,
  },
})

export const menubarSubContent = tv({
  base: [
    'z-50 min-w-32 overflow-hidden rounded-md border border-default-200 bg-white p-1 shadow-lg',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2',
    'data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
  ],
})

export const menubarLabel = tv({
  base: 'px-1.5 py-1 text-xs font-medium text-default-500',
  variants: {
    inset: {
      true: 'pl-7',
      false: '',
    },
  },
  defaultVariants: {
    inset: false,
  },
})

export const menubarSeparator = tv({
  base: '-mx-1 my-1 h-px bg-default-200',
})

export const menubarShortcut = tv({
  base: 'ml-auto text-xs tracking-widest text-default-400 group-focus:text-default-500',
})

export type MenubarItemVariant = NonNullable<VariantProps<typeof menubarItem>['variant']>
