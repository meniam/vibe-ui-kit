import { tv, type VariantProps } from '@/lib/tv'

export const toastViewport = tv({
  base: [
    'fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4',
    'sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]',
  ],
})

export const toastRoot = tv({
  base: [
    'group pointer-events-auto relative flex w-full items-center justify-between',
    'space-x-4 overflow-hidden rounded-md border p-4 pr-8 shadow-lg',
    'transition-all',
    'data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)]',
    'data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[swipe=end]:animate-out data-[state=closed]:fade-out-80',
    'data-[state=closed]:slide-out-to-right-full',
    'data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full',
  ],
  variants: {
    variant: {
      default: 'border-default-200 bg-white text-default-900',
      success: 'border-success-200 bg-success-50 text-success-900',
      warning: 'border-warning-200 bg-warning-50 text-warning-900',
      danger: 'border-danger-200 bg-danger-50 text-danger-900',
      info: 'border-info-200 bg-info-50 text-info-900',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export const toastTitle = tv({
  base: 'text-sm font-semibold [&+div]:text-xs',
})

export const toastDescription = tv({
  base: 'text-sm opacity-90',
})

export const toastAction = tv({
  base: [
    'inline-flex h-8 shrink-0 items-center justify-center rounded-md border border-default-200',
    'bg-transparent px-3 text-sm font-medium transition-colors',
    'hover:bg-default-100 focus:outline-none focus:ring-2 focus:ring-default-500 focus:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
})

export const toastClose = tv({
  base: [
    'absolute right-2 top-2 rounded-md p-1 text-default-400',
    'opacity-0 transition-opacity hover:text-default-900',
    'focus:opacity-100 focus:outline-none focus:ring-2',
    'group-hover:opacity-100',
  ],
})

export type ToastVariant = NonNullable<VariantProps<typeof toastRoot>['variant']>
