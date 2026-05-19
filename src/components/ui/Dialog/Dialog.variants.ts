import { tv, type VariantProps } from '@/lib/tv'

export const dialogOverlay = tv({
  base: [
    'fixed inset-0 z-50 bg-black/50',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
  ],
})

export const dialogContent = tv({
  base: [
    'fixed left-[50%] top-[50%] z-50 translate-x-[-50%] translate-y-[-50%]',
    'w-full bg-white shadow-lg duration-200',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    'data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]',
    'data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]',
  ],
  variants: {
    size: {
      sm: 'max-w-sm rounded-lg p-6',
      md: 'max-w-lg rounded-lg p-6',
      lg: 'max-w-2xl rounded-lg p-6',
      xl: 'max-w-4xl rounded-lg p-6',
      full: 'max-w-[95vw] max-h-[95vh] rounded-lg p-6 overflow-y-auto',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export const dialogHeader = tv({
  base: 'flex flex-col gap-1.5 mb-4',
})

export const dialogTitle = tv({
  base: 'text-lg font-semibold leading-none tracking-tight text-default-900',
})

export const dialogDescription = tv({
  base: 'text-sm text-default-500',
})

export const dialogFooter = tv({
  base: 'flex flex-col-reverse sm:flex-row sm:justify-end gap-2 mt-6',
})

export const dialogClose = tv({
  base: [
    'absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity',
    'hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-default-500 focus:ring-offset-2',
    'disabled:pointer-events-none',
    'data-[state=open]:bg-default-100 data-[state=open]:text-default-500',
  ],
})

export type DialogSize = NonNullable<VariantProps<typeof dialogContent>['size']>
