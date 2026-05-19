import { tv, type VariantProps } from '@/lib/tv'

export const alertDialogOverlay = tv({
  base: [
    'fixed inset-0 z-50 bg-black/50',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
  ],
})

export const alertDialogContent = tv({
  base: [
    'fixed left-[50%] top-[50%] z-50 max-w-lg w-full translate-x-[-50%] translate-y-[-50%]',
    'bg-white shadow-lg rounded-lg p-6 duration-200',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    'data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]',
    'data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]',
  ],
})

export const alertDialogHeader = tv({
  base: 'flex flex-col gap-2 mb-4',
})

export const alertDialogFooter = tv({
  base: 'flex flex-col-reverse sm:flex-row sm:justify-end gap-2 mt-6',
})

export const alertDialogTitle = tv({
  base: 'text-lg font-semibold text-default-900',
})

export const alertDialogDescription = tv({
  base: 'text-sm text-default-500',
})
