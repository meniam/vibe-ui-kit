import { tv, type VariantProps } from '@/lib/tv'

export const item = tv({
  base: [
    'flex w-full items-center gap-2 rounded-md',
    'text-sm font-normal transition-colors cursor-default select-none',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-inset',
    '[&_[data-icon]]:w-4 [&_[data-icon]]:h-4 [&_[data-icon]]:shrink-0 [&_[data-icon]]:pointer-events-none',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
  ],
  variants: {
    variant: {
      default: 'text-default-700 hover:bg-default-100 focus-visible:ring-default-500',
      primary:
        'text-default-700 hover:bg-primary-50 hover:text-primary-700 focus-visible:ring-primary-500',
      secondary: 'text-default-600 hover:bg-default-100 focus-visible:ring-default-500',
      success:
        'text-default-700 hover:bg-success-50 hover:text-success-700 focus-visible:ring-success-500',
      warning:
        'text-default-700 hover:bg-warning-50 hover:text-warning-700 focus-visible:ring-warning-500',
      danger:
        'text-default-700 hover:bg-danger-50 hover:text-danger-700 focus-visible:ring-danger-500',
      info: 'text-default-700 hover:bg-info-50 hover:text-info-700 focus-visible:ring-info-500',
      light: 'text-default-600 hover:bg-default-50 focus-visible:ring-default-400',
      dark: 'text-default-700 hover:bg-default-200 hover:text-default-900 focus-visible:ring-default-500',
      muted: 'text-default-400 hover:bg-default-100 focus-visible:ring-default-400',
    },
    size: {
      xs: 'py-0.5 px-1 gap-1 text-xs min-h-6',
      sm: 'py-1 px-1.5 gap-1.5 text-sm min-h-7',
      md: 'py-1.5 px-2 gap-2 text-md min-h-8',
      lg: 'py-2 px-2.5 gap-2.5 text-lg min-h-9',
      xl: 'py-2.5 px-3 gap-3 text-xl min-h-10',
    },
    selected: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    { selected: true, variant: 'default', class: 'bg-default-100 text-default-900 font-medium' },
    { selected: true, variant: 'primary', class: 'bg-primary-50 text-primary-700 font-medium' },
    { selected: true, variant: 'secondary', class: 'bg-default-100 text-default-900 font-medium' },
    { selected: true, variant: 'success', class: 'bg-success-50 text-success-700 font-medium' },
    { selected: true, variant: 'warning', class: 'bg-warning-50 text-warning-700 font-medium' },
    { selected: true, variant: 'danger', class: 'bg-danger-50 text-danger-700 font-medium' },
    { selected: true, variant: 'info', class: 'bg-info-50 text-info-700 font-medium' },
    { selected: true, variant: 'light', class: 'bg-default-50 text-default-700 font-medium' },
    { selected: true, variant: 'dark', class: 'bg-default-200 text-default-900 font-medium' },
    { selected: true, variant: 'muted', class: 'bg-default-100 text-default-600 font-medium' },
  ],
  defaultVariants: {
    variant: 'default',
    size: 'md',
    selected: false,
  },
})

export type ItemVariant = NonNullable<VariantProps<typeof item>['variant']>
export type ItemSize = NonNullable<VariantProps<typeof item>['size']>
