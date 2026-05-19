import { tv, type VariantProps } from '@/lib/tv'

export const button = tv({
  base: [
    'inline-flex items-center justify-center font-normal rounded-md border transition-[background-color_200ms,border-color_400ms]',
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
      link: '',
      close: '',
      utility: 'p-1.5 aspect-square',
    },
    size: {
      xs: 'h-8 px-2 py-2 text-xs leading-none',
      sm: 'h-9 px-2.5 py-2 text-sm leading-none',
      md: 'h-10 px-3 py-2.5 text-md leading-none',
      lg: 'h-11 px-3 py-3 text-lg leading-none',
      xl: 'h-12 px-4 py-3 text-xl leading-none',
    },
    loading: {
      true: 'cursor-wait',
      false: '',
    },
    hoverVariant: {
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
  },
  compoundVariants: [
    // ── solid ──
    {
      mode: 'solid',
      variant: 'default',
      class:
        'bg-white text-default-700 border-default-200 hover:bg-default-200 hover:border-default-200 hover:text-default-900 focus-visible:ring-default-400',
    },
    {
      mode: 'solid',
      variant: 'primary',
      class:
        'bg-primary-600 text-white border-primary-600 hover:bg-primary-700 hover:border-primary-700 focus-visible:ring-primary-500',
    },
    {
      mode: 'solid',
      variant: 'secondary',
      class:
        'bg-default-200 text-default-900 border-default-200 hover:bg-default-300 hover:border-default-300 focus-visible:ring-default-200',
    },
    {
      mode: 'solid',
      variant: 'success',
      class:
        'bg-success-600 text-white border-success-600 hover:bg-success-700 hover:border-success-700 focus-visible:ring-success-500',
    },
    {
      mode: 'solid',
      variant: 'warning',
      class:
        'bg-warning-400 text-default-900 border-warning-400 hover:bg-warning-500 hover:border-warning-500 hover:text-black focus-visible:ring-warning-400',
    },
    {
      mode: 'solid',
      variant: 'danger',
      class:
        'bg-danger-600 text-white border-danger-600 hover:bg-danger-700 hover:border-danger-700 focus-visible:ring-danger-500',
    },
    {
      mode: 'solid',
      variant: 'info',
      class:
        'bg-info-500 text-white border-info-500 hover:bg-info-600 hover:border-info-600 focus-visible:ring-info-400',
    },
    {
      mode: 'solid',
      variant: 'light',
      class:
        'bg-default-100 text-default-700 border-default-200 hover:bg-default-300 hover:border-default-300 focus-visible:ring-default-400',
    },
    {
      mode: 'solid',
      variant: 'dark',
      class:
        'bg-default-800 text-white border-default-800 hover:bg-default-900 hover:border-default-900 focus-visible:ring-default-500 focus-visible:ring-offset-default-800',
    },
    {
      mode: 'solid',
      variant: 'muted',
      class:
        'bg-default-50 text-default-500 border-default-200 hover:bg-default-200 hover:border-default-200 focus-visible:ring-default-400',
    },

    // ── outline ──
    {
      mode: 'outline',
      variant: 'default',
      class:
        'bg-transparent border-default-300 text-default-700 hover:bg-default-200 hover:border-default-200 hover:text-default-900 focus-visible:ring-default-500',
    },
    {
      mode: 'outline',
      variant: 'primary',
      class:
        'bg-transparent border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white hover:border-primary-600 focus-visible:ring-primary-500',
    },
    {
      mode: 'outline',
      variant: 'secondary',
      class:
        'bg-transparent border-default-400 text-default-700 hover:bg-default-300 hover:border-default-300 focus-visible:ring-default-500',
    },
    {
      mode: 'outline',
      variant: 'success',
      class:
        'bg-transparent border-success-600 text-success-600 hover:bg-success-600 hover:text-white hover:border-success-600 focus-visible:ring-success-500',
    },
    {
      mode: 'outline',
      variant: 'warning',
      class:
        'bg-transparent border-warning-500 text-warning-500 hover:bg-warning-500 hover:border-warning-500 hover:text-black focus-visible:ring-warning-400',
    },
    {
      mode: 'outline',
      variant: 'danger',
      class:
        'bg-transparent border-danger-600 text-danger-600 hover:bg-danger-600 hover:text-white hover:border-danger-600 focus-visible:ring-danger-500',
    },
    {
      mode: 'outline',
      variant: 'info',
      class:
        'bg-transparent border-primary-500 text-primary-500 hover:bg-info-500 hover:text-white hover:border-info-500 focus-visible:ring-info-400',
    },
    {
      mode: 'outline',
      variant: 'light',
      class:
        'bg-transparent border-default-200 text-default-700 hover:bg-default-300 hover:border-default-300 focus-visible:ring-default-500',
    },
    {
      mode: 'outline',
      variant: 'dark',
      class:
        'bg-transparent border-default-600 text-default-700 hover:bg-default-800 hover:text-white hover:border-default-800 focus-visible:ring-default-500 focus-visible:ring-offset-default-800',
    },
    {
      mode: 'outline',
      variant: 'muted',
      class:
        'bg-transparent border-default-300 text-default-400 hover:bg-default-100 hover:border-default-100 focus-visible:ring-default-400',
    },

    // ── ghost ──
    {
      mode: 'ghost',
      variant: 'default',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-default-100 hover:border-default-100 focus-visible:ring-default-500',
    },
    {
      mode: 'ghost',
      variant: 'primary',
      class:
        'bg-transparent text-default-700 border-transparent hover:text-white hover:bg-primary-600 hover:border-primary-600 focus-visible:ring-primary-500',
    },
    {
      mode: 'ghost',
      variant: 'secondary',
      class:
        'bg-transparent text-default-700 border-transparent hover:text-black hover:bg-default-100 hover:border-default-100 focus-visible:ring-default-500',
    },
    {
      mode: 'ghost',
      variant: 'success',
      class:
        'bg-transparent text-default-700 border-transparent hover:text-white hover:bg-success-600 hover:border-success-600 focus-visible:ring-success-500',
    },
    {
      mode: 'ghost',
      variant: 'warning',
      class:
        'bg-transparent text-default-700 border-transparent hover:text-black hover:bg-warning-500 hover:border-warning-500 focus-visible:ring-warning-400',
    },
    {
      mode: 'ghost',
      variant: 'danger',
      class:
        'bg-transparent text-default-700 border-transparent hover:text-white hover:bg-danger-600 hover:border-danger-600 focus-visible:ring-danger-500',
    },
    {
      mode: 'ghost',
      variant: 'info',
      class:
        'bg-transparent text-default-700 border-transparent hover:text-white hover:bg-info-600 hover:border-info-600 focus-visible:ring-info-500',
    },
    {
      mode: 'ghost',
      variant: 'light',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-default-100 hover:border-default-100 focus-visible:ring-default-400',
    },
    {
      mode: 'ghost',
      variant: 'dark',
      class:
        'bg-transparent text-default-700 border-transparent hover:bg-default-800 hover:text-white hover:border-default-800 focus-visible:ring-default-500 focus-visible:ring-offset-default-800',
    },
    {
      mode: 'ghost',
      variant: 'muted',
      class:
        'bg-transparent text-default-400 border-transparent hover:bg-default-100 hover:border-default-100 focus-visible:ring-default-400',
    },

    // ── link ──
    {
      mode: 'link',
      variant: 'default',
      class:
        'bg-transparent text-primary-600 border-transparent hover:text-primary-700 hover:underline hover:underline-offset-2 focus-visible:ring-primary-500',
    },
    {
      mode: 'link',
      variant: 'primary',
      class:
        'bg-transparent text-primary-600 border-transparent hover:text-primary-700 hover:underline hover:underline-offset-2 focus-visible:ring-primary-500',
    },
    {
      mode: 'link',
      variant: 'secondary',
      class:
        'bg-transparent text-default-600 border-transparent hover:text-default-800 hover:underline hover:underline-offset-2 focus-visible:ring-default-500',
    },
    {
      mode: 'link',
      variant: 'success',
      class:
        'bg-transparent text-success-600 border-transparent hover:text-success-700 hover:underline hover:underline-offset-2 focus-visible:ring-success-500',
    },
    {
      mode: 'link',
      variant: 'warning',
      class:
        'bg-transparent text-warning-400 border-transparent hover:text-warning-500 hover:underline hover:underline-offset-2 focus-visible:ring-warning-400',
    },
    {
      mode: 'link',
      variant: 'danger',
      class:
        'bg-transparent text-danger-600 border-transparent hover:text-danger-700 hover:underline hover:underline-offset-2 focus-visible:ring-danger-500',
    },
    {
      mode: 'link',
      variant: 'info',
      class:
        'bg-transparent text-primary-600 border-transparent hover:text-primary-700 hover:underline hover:underline-offset-2 focus-visible:ring-primary-500',
    },
    {
      mode: 'link',
      variant: 'light',
      class:
        'bg-transparent text-default-600 border-transparent hover:text-default-800 hover:underline hover:underline-offset-2 focus-visible:ring-default-500',
    },
    {
      mode: 'link',
      variant: 'dark',
      class:
        'bg-transparent text-black border-transparent hover:text-default-800 hover:underline hover:underline-offset-2 focus-visible:ring-default-500',
    },
    {
      mode: 'link',
      variant: 'muted',
      class:
        'bg-transparent text-default-400 border-transparent hover:text-default-600 hover:underline hover:underline-offset-2 focus-visible:ring-default-400',
    },

    // ── close ──
    {
      mode: 'close',
      class:
        'bg-transparent text-default-400 border-transparent hover:text-black focus-visible:ring-0 rounded-full',
    },

    // ── utility (colors) ──
    {
      mode: 'utility',
      variant: 'default',
      class:
        'bg-transparent text-default-500 border-transparent hover:text-default-700 focus-visible:ring-default-500',
    },
    {
      mode: 'utility',
      variant: 'primary',
      class:
        'bg-transparent text-default-500 border-transparent hover:text-primary-600 focus-visible:ring-primary-500',
    },
    {
      mode: 'utility',
      variant: 'secondary',
      class:
        'bg-transparent text-default-500 border-transparent hover:text-default-700 focus-visible:ring-default-500',
    },
    {
      mode: 'utility',
      variant: 'success',
      class:
        'bg-transparent text-default-500 border-transparent hover:text-success-600 focus-visible:ring-success-500',
    },
    {
      mode: 'utility',
      variant: 'warning',
      class:
        'bg-transparent text-default-500 border-transparent hover:text-warning-500 focus-visible:ring-warning-400',
    },
    {
      mode: 'utility',
      variant: 'danger',
      class:
        'bg-transparent text-default-500 border-transparent hover:text-danger-600 focus-visible:ring-danger-500',
    },
    {
      mode: 'utility',
      variant: 'info',
      class:
        'bg-transparent text-default-500 border-transparent hover:text-info-600 focus-visible:ring-info-500',
    },
    {
      mode: 'utility',
      variant: 'light',
      class:
        'bg-transparent text-default-500 border-transparent hover:text-default-700 focus-visible:ring-default-400',
    },
    {
      mode: 'utility',
      variant: 'dark',
      class:
        'bg-transparent text-default-500 border-transparent hover:text-default-800 focus-visible:ring-default-500',
    },
    {
      mode: 'utility',
      variant: 'muted',
      class:
        'bg-transparent text-default-400 border-transparent hover:text-default-600 focus-visible:ring-default-400',
    },

    // ── utility (icon sizes per size) ──
    { mode: 'utility', size: 'xs', class: '!h-max !p-1 [&_[data-icon]]:w-3 [&_[data-icon]]:h-3' },
    {
      mode: 'utility',
      size: 'sm',
      class: '!h-max !p-1 [&_[data-icon]]:w-3.5 [&_[data-icon]]:h-3.5',
    },
    {
      mode: 'utility',
      size: 'md',
      class: '!h-max !p-1.5 [&_[data-icon]]:w-4 [&_[data-icon]]:h-4',
    },
    {
      mode: 'utility',
      size: 'lg',
      class: '!h-max !p-1.5 [&_[data-icon]]:w-[18px] [&_[data-icon]]:h-[18px]',
    },
    {
      mode: 'utility',
      size: 'xl',
      class: '!h-max !p-1.5 [&_[data-icon]]:w-5 [&_[data-icon]]:h-5',
    },

    // ── disabled states ──
    { mode: 'outline', loading: false, class: '' },
    { mode: 'link', loading: false, class: '' },

    // ── hoverVariant overrides (solid) ──
    {
      mode: 'solid',
      hoverVariant: 'default',
      class: 'hover:bg-white hover:border-default-200 hover:text-default-700',
    },
    {
      mode: 'solid',
      hoverVariant: 'primary',
      class: 'hover:bg-primary-600 hover:border-primary-600 hover:text-white',
    },
    {
      mode: 'solid',
      hoverVariant: 'secondary',
      class: 'hover:bg-default-200 hover:border-default-200 hover:text-default-900',
    },
    {
      mode: 'solid',
      hoverVariant: 'success',
      class: 'hover:bg-success-600 hover:border-success-600 hover:text-white',
    },
    {
      mode: 'solid',
      hoverVariant: 'warning',
      class: 'hover:bg-warning-500 hover:border-warning-500 hover:text-black',
    },
    {
      mode: 'solid',
      hoverVariant: 'danger',
      class: 'hover:bg-danger-600 hover:border-danger-600 hover:text-white',
    },
    {
      mode: 'solid',
      hoverVariant: 'info',
      class: 'hover:bg-info-500 hover:border-info-500 hover:text-white',
    },
    {
      mode: 'solid',
      hoverVariant: 'light',
      class: 'hover:bg-default-100 hover:border-default-200 hover:text-default-700',
    },
    {
      mode: 'solid',
      hoverVariant: 'dark',
      class: 'hover:bg-default-800 hover:border-default-800 hover:text-white',
    },
    {
      mode: 'solid',
      hoverVariant: 'muted',
      class: 'hover:bg-default-50 hover:border-default-200 hover:text-default-600',
    },

    // ── hoverVariant overrides (outline) ──
    {
      mode: 'outline',
      hoverVariant: 'default',
      class: 'hover:bg-default-200 hover:border-default-200 hover:text-default-900',
    },
    {
      mode: 'outline',
      hoverVariant: 'primary',
      class: 'hover:bg-primary-600 hover:border-primary-600 hover:text-white',
    },
    {
      mode: 'outline',
      hoverVariant: 'secondary',
      class: 'hover:bg-default-300 hover:border-default-300 hover:text-default-900',
    },
    {
      mode: 'outline',
      hoverVariant: 'success',
      class: 'hover:bg-success-600 hover:border-success-600 hover:text-white',
    },
    {
      mode: 'outline',
      hoverVariant: 'warning',
      class: 'hover:bg-warning-500 hover:border-warning-500 hover:text-black',
    },
    {
      mode: 'outline',
      hoverVariant: 'danger',
      class: 'hover:bg-danger-600 hover:border-danger-600 hover:text-white',
    },
    {
      mode: 'outline',
      hoverVariant: 'info',
      class: 'hover:bg-info-500 hover:border-info-500 hover:text-white',
    },
    {
      mode: 'outline',
      hoverVariant: 'light',
      class: 'hover:bg-default-100 hover:border-default-200 hover:text-default-700',
    },
    {
      mode: 'outline',
      hoverVariant: 'dark',
      class: 'hover:bg-default-800 hover:border-default-800 hover:text-white',
    },
    {
      mode: 'outline',
      hoverVariant: 'muted',
      class: 'hover:bg-default-50 hover:border-default-200 hover:text-default-600',
    },

    // ── loading + padding adjustments ──
    { loading: true, size: 'xs', class: 'px-1.5' },
    { loading: true, size: 'sm', class: 'px-2.5' },
    { loading: true, size: 'md', class: 'px-3.5' },
    { loading: true, size: 'lg', class: 'px-5.5' },
    { loading: true, size: 'xl', class: 'px-7.5' },
  ],
  defaultVariants: {
    variant: 'primary',
    mode: 'solid',
    size: 'md',
    loading: false,
  },
})

export type ButtonVariant = NonNullable<VariantProps<typeof button>['variant']>
export type ButtonMode = NonNullable<VariantProps<typeof button>['mode']>
export type ButtonSize = NonNullable<VariantProps<typeof button>['size']>
