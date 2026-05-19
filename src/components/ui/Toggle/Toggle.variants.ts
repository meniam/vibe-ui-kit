import { tv, type VariantProps } from '@/lib/tv'

export const toggle = tv({
  base: [
    'inline-flex items-center justify-center font-normal rounded-md border',
    'transition-[background-color_200ms,border-color_200ms]',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    '[&_[data-icon]]:w-4 [&_[data-icon]]:h-4 [&_[data-icon]]:shrink-0 [&_[data-icon]]:pointer-events-none [&_[data-icon]]:text-current',
  ],
  variants: {
    variant: {
      default: '',
      primary: '',
      secondary: '',
      success: '',
      warning: '',
      danger: '',
      info: '',
      light: '',
      dark: '',
      muted: '',
    },
    mode: {
      solid: '',
      outline: '',
      ghost: '',
    },
    size: {
      xs: 'h-8 px-2 py-2 text-xs leading-none',
      sm: 'h-9 px-2.5 py-2 text-sm leading-none',
      md: 'h-10 px-3 py-2.5 text-md leading-none',
      lg: 'h-11 px-3 py-3 text-lg leading-none',
      xl: 'h-12 px-4 py-3 text-xl leading-none',
    },
  },
  compoundVariants: [
    // ── solid ──
    {
      mode: 'solid',
      variant: 'default',
      class:
        'bg-white text-default-700 border-default-200 hover:bg-default-200 data-[state=on]:bg-default-200 data-[state=on]:border-default-200 focus-visible:ring-default-400',
    },
    {
      mode: 'solid',
      variant: 'primary',
      class:
        'bg-primary-600 text-white border-primary-600 hover:bg-primary-700 data-[state=on]:bg-primary-700 data-[state=on]:border-primary-700 focus-visible:ring-primary-500',
    },
    {
      mode: 'solid',
      variant: 'secondary',
      class:
        'bg-default-200 text-default-900 border-default-200 hover:bg-default-300 data-[state=on]:bg-default-300 data-[state=on]:border-default-300 focus-visible:ring-default-200',
    },
    {
      mode: 'solid',
      variant: 'success',
      class:
        'bg-success-600 text-white border-success-600 hover:bg-success-700 data-[state=on]:bg-success-700 data-[state=on]:border-success-700 focus-visible:ring-success-500',
    },
    {
      mode: 'solid',
      variant: 'warning',
      class:
        'bg-warning-400 text-default-900 border-warning-400 hover:bg-warning-500 data-[state=on]:bg-warning-500 data-[state=on]:border-warning-500 focus-visible:ring-warning-400',
    },
    {
      mode: 'solid',
      variant: 'danger',
      class:
        'bg-danger-600 text-white border-danger-600 hover:bg-danger-700 data-[state=on]:bg-danger-700 data-[state=on]:border-danger-700 focus-visible:ring-danger-500',
    },
    {
      mode: 'solid',
      variant: 'info',
      class:
        'bg-info-500 text-white border-info-500 hover:bg-info-600 data-[state=on]:bg-info-600 data-[state=on]:border-info-600 focus-visible:ring-info-400',
    },
    {
      mode: 'solid',
      variant: 'light',
      class:
        'bg-default-100 text-default-700 border-default-200 hover:bg-default-300 data-[state=on]:bg-default-300 focus-visible:ring-default-400',
    },
    {
      mode: 'solid',
      variant: 'dark',
      class:
        'bg-default-800 text-white border-default-800 hover:bg-default-900 data-[state=on]:bg-default-900 data-[state=on]:border-default-900 focus-visible:ring-default-500',
    },
    {
      mode: 'solid',
      variant: 'muted',
      class:
        'bg-default-50 text-default-500 border-default-200 hover:bg-default-200 data-[state=on]:bg-default-200 focus-visible:ring-default-400',
    },

    // ── outline ──
    {
      mode: 'outline',
      variant: 'default',
      class:
        'bg-transparent border-default-300 text-default-700 hover:bg-default-200 data-[state=on]:bg-default-200 data-[state=on]:border-default-300 focus-visible:ring-default-500',
    },
    {
      mode: 'outline',
      variant: 'primary',
      class:
        'bg-transparent border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white data-[state=on]:bg-primary-600 data-[state=on]:text-white focus-visible:ring-primary-500',
    },
    {
      mode: 'outline',
      variant: 'secondary',
      class:
        'bg-transparent border-default-400 text-default-700 hover:bg-default-300 data-[state=on]:bg-default-300 focus-visible:ring-default-500',
    },
    {
      mode: 'outline',
      variant: 'success',
      class:
        'bg-transparent border-success-600 text-success-600 hover:bg-success-600 hover:text-white data-[state=on]:bg-success-600 data-[state=on]:text-white focus-visible:ring-success-500',
    },
    {
      mode: 'outline',
      variant: 'warning',
      class:
        'bg-transparent border-warning-500 text-warning-500 hover:bg-warning-500 hover:text-black data-[state=on]:bg-warning-500 data-[state=on]:text-black focus-visible:ring-warning-400',
    },
    {
      mode: 'outline',
      variant: 'danger',
      class:
        'bg-transparent border-danger-600 text-danger-600 hover:bg-danger-600 hover:text-white data-[state=on]:bg-danger-600 data-[state=on]:text-white focus-visible:ring-danger-500',
    },
    {
      mode: 'outline',
      variant: 'info',
      class:
        'bg-transparent border-info-500 text-info-500 hover:bg-info-500 hover:text-white data-[state=on]:bg-info-500 data-[state=on]:text-white focus-visible:ring-info-400',
    },
    {
      mode: 'outline',
      variant: 'light',
      class:
        'bg-transparent border-default-200 text-default-700 hover:bg-default-300 data-[state=on]:bg-default-300 focus-visible:ring-default-500',
    },
    {
      mode: 'outline',
      variant: 'dark',
      class:
        'bg-transparent border-default-600 text-default-700 hover:bg-default-800 hover:text-white data-[state=on]:bg-default-800 data-[state=on]:text-white focus-visible:ring-default-500',
    },
    {
      mode: 'outline',
      variant: 'muted',
      class:
        'bg-transparent border-default-300 text-default-400 hover:bg-default-100 data-[state=on]:bg-default-100 focus-visible:ring-default-400',
    },

    // ── ghost ──
    {
      mode: 'ghost',
      variant: 'default',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-default-100 data-[state=on]:bg-default-100 focus-visible:ring-default-500',
    },
    {
      mode: 'ghost',
      variant: 'primary',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-primary-100 hover:text-primary-700 data-[state=on]:bg-primary-100 data-[state=on]:text-primary-700 focus-visible:ring-primary-500',
    },
    {
      mode: 'ghost',
      variant: 'secondary',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-default-100 data-[state=on]:bg-default-100 focus-visible:ring-default-500',
    },
    {
      mode: 'ghost',
      variant: 'success',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-success-100 hover:text-success-700 data-[state=on]:bg-success-100 data-[state=on]:text-success-700 focus-visible:ring-success-500',
    },
    {
      mode: 'ghost',
      variant: 'warning',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-warning-100 hover:text-warning-700 data-[state=on]:bg-warning-100 data-[state=on]:text-warning-700 focus-visible:ring-warning-400',
    },
    {
      mode: 'ghost',
      variant: 'danger',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-danger-100 hover:text-danger-700 data-[state=on]:bg-danger-100 data-[state=on]:text-danger-700 focus-visible:ring-danger-500',
    },
    {
      mode: 'ghost',
      variant: 'info',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-info-100 hover:text-info-700 data-[state=on]:bg-info-100 data-[state=on]:text-info-700 focus-visible:ring-info-500',
    },
    {
      mode: 'ghost',
      variant: 'light',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-default-100 data-[state=on]:bg-default-100 focus-visible:ring-default-400',
    },
    {
      mode: 'ghost',
      variant: 'dark',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-default-200 data-[state=on]:bg-default-800 data-[state=on]:text-white focus-visible:ring-default-500',
    },
    {
      mode: 'ghost',
      variant: 'muted',
      class:
        'bg-transparent text-default-400 border-transparent hover:bg-default-100 data-[state=on]:bg-default-100 data-[state=on]:text-default-600 focus-visible:ring-default-400',
    },
  ],
  defaultVariants: {
    variant: 'default',
    mode: 'outline',
    size: 'md',
  },
})

export type ToggleVariant = NonNullable<VariantProps<typeof toggle>['variant']>
export type ToggleMode = NonNullable<VariantProps<typeof toggle>['mode']>
export type ToggleSize = NonNullable<VariantProps<typeof toggle>['size']>
