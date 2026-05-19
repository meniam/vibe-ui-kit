import { tv, type VariantProps } from '@/lib/tv'

export const sidebarRoot = tv({
  base: 'flex flex-col',
  variants: {
    width: {
      sm: 'w-48',
      md: 'w-56',
      lg: 'w-64',
      xl: 'w-72',
    },
    variant: {
      default: 'border-r border-default-200 bg-white text-default-900',
      dark: 'border-r border-default-700 bg-default-900 text-white',
    },
  },
  defaultVariants: {
    width: 'md',
    variant: 'default',
  },
})

export const sidebarHeader = tv({
  base: 'flex h-14 shrink-0 items-center px-4',
  variants: {
    variant: {
      default: 'border-b border-default-200',
      dark: 'border-b border-default-700',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export const sidebarContent = tv({
  base: 'flex-1 overflow-y-auto py-2',
})

export const sidebarFooter = tv({
  base: 'shrink-0 p-4',
  variants: {
    variant: {
      default: 'border-t border-default-200',
      dark: 'border-t border-default-700',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export const sidebarGroup = tv({
  base: 'px-2 py-1',
})

export const sidebarGroupLabel = tv({
  base: 'px-2 py-1.5 text-xs font-semibold uppercase tracking-wider',
  variants: {
    variant: {
      default: 'text-default-400',
      dark: 'text-default-500',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export const sidebarMenu = tv({
  base: 'flex flex-col gap-0.5',
})

export const sidebarMenuItem = tv({
  base: '',
})

export const sidebarMenuButton = tv({
  base: [
    'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-normal',
    'transition-colors focus:outline-none focus-visible:ring-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    '[&_[data-icon]]:w-4 [&_[data-icon]]:h-4 [&_[data-icon]]:shrink-0 [&_[data-icon]]:pointer-events-none',
  ],
  variants: {
    variant: {
      default: 'hover:bg-default-100 focus-visible:ring-default-500',
      dark: 'hover:bg-default-800 focus-visible:ring-default-500',
    },
    isActive: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    { isActive: true, variant: 'default', class: 'bg-default-100 font-medium text-default-900' },
    { isActive: true, variant: 'dark', class: 'bg-default-800 font-medium text-white' },
  ],
  defaultVariants: {
    variant: 'default',
    isActive: false,
  },
})

export type SidebarVariant = NonNullable<VariantProps<typeof sidebarRoot>['variant']>
export type SidebarWidth = NonNullable<VariantProps<typeof sidebarRoot>['width']>
