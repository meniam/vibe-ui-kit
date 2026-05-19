import { tv, type VariantProps } from '@/lib/tv'

export const sheetOverlay = tv({
  base: [
    'fixed inset-0 z-50 bg-black/50',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
  ],
})

export const sheetContent = tv({
  base: [
    'fixed z-50 bg-white shadow-xl transition ease-in-out',
    'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500',
  ],
  variants: {
    side: {
      top: [
        'inset-x-0 top-0 border-b border-default-200',
        'data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
      ],
      bottom: [
        'inset-x-0 bottom-0 border-t border-default-200',
        'data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
      ],
      left: [
        'inset-y-0 left-0 h-full w-3/4 border-r border-default-200 sm:max-w-sm',
        'data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left',
      ],
      right: [
        'inset-y-0 right-0 h-full w-3/4 border-l border-default-200 sm:max-w-sm',
        'data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right',
      ],
    },
  },
  defaultVariants: {
    side: 'right',
  },
})

export const sheetHeader = tv({
  base: 'flex flex-col gap-1.5 p-6 pb-0',
})

export const sheetFooter = tv({
  base: 'flex flex-col-reverse sm:flex-row sm:justify-end gap-2 p-6 pt-0',
})

export const sheetTitle = tv({
  base: 'text-lg font-semibold text-default-900',
})

export const sheetDescription = tv({
  base: 'text-sm text-default-500',
})

export const sheetClose = tv({
  base: [
    'absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity',
    'hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-default-500 focus:ring-offset-2',
    'disabled:pointer-events-none',
  ],
})

export type SheetSide = NonNullable<VariantProps<typeof sheetContent>['side']>
