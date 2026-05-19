import { tv, type VariantProps } from '@/lib/tv'

export const drawerOverlay = tv({
  base: 'fixed inset-0 z-50 bg-black/50',
})

export const drawerContent = tv({
  base: [
    'fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-xl bg-white shadow-xl',
    'border-t border-default-200',
  ],
})

export const drawerHandle = tv({
  base: 'mx-auto mt-4 h-2 w-[100px] rounded-full bg-default-300',
})

export const drawerHeader = tv({
  base: 'flex flex-col gap-1.5 p-6 pb-0',
})

export const drawerFooter = tv({
  base: 'flex flex-col gap-2 p-6 pt-0',
})

export const drawerTitle = tv({
  base: 'text-lg font-semibold text-default-900',
})

export const drawerDescription = tv({
  base: 'text-sm text-default-500',
})
