import { tv, type VariantProps } from '@/lib/tv'

export const badge = tv({
  base: [
    'inline-flex items-center justify-center rounded-full font-medium border',
    'transition-colors duration-150',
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
      xs: 'h-4 px-1.5 text-xs leading-none gap-0.5',
      sm: 'h-5 px-2 text-sm leading-none gap-1',
      md: 'h-6 px-2.5 text-md leading-none gap-1',
      lg: 'h-6 px-2.5 text-lg leading-none gap-1',
      xl: 'h-6 px-2.5 text-xl leading-none gap-1',
    },
  },
  compoundVariants: [
    // ── solid ──
    {
      mode: 'solid',
      variant: 'default',
      class: 'bg-default-100 text-default-700 border-default-100',
    },
    {
      mode: 'solid',
      variant: 'primary',
      class: 'bg-primary-100 text-primary-700 border-primary-100',
    },
    {
      mode: 'solid',
      variant: 'secondary',
      class: 'bg-default-200 text-default-800 border-default-200',
    },
    {
      mode: 'solid',
      variant: 'success',
      class: 'bg-success-100 text-success-700 border-success-100',
    },
    {
      mode: 'solid',
      variant: 'warning',
      class: 'bg-warning-100 text-warning-700 border-warning-100',
    },
    { mode: 'solid', variant: 'danger', class: 'bg-danger-100 text-danger-700 border-danger-100' },
    { mode: 'solid', variant: 'info', class: 'bg-info-100 text-info-700 border-info-100' },
    { mode: 'solid', variant: 'light', class: 'bg-default-50 text-default-600 border-default-50' },
    { mode: 'solid', variant: 'dark', class: 'bg-default-800 text-white border-default-800' },
    {
      mode: 'solid',
      variant: 'muted',
      class: 'bg-default-100 text-default-400 border-default-100',
    },
    // ── outline ──
    {
      mode: 'outline',
      variant: 'default',
      class: 'bg-transparent border-default-300 text-default-700',
    },
    {
      mode: 'outline',
      variant: 'primary',
      class: 'bg-transparent border-primary-400 text-primary-600',
    },
    {
      mode: 'outline',
      variant: 'secondary',
      class: 'bg-transparent border-default-400 text-default-700',
    },
    {
      mode: 'outline',
      variant: 'success',
      class: 'bg-transparent border-success-400 text-success-600',
    },
    {
      mode: 'outline',
      variant: 'warning',
      class: 'bg-transparent border-warning-400 text-warning-600',
    },
    {
      mode: 'outline',
      variant: 'danger',
      class: 'bg-transparent border-danger-400 text-danger-600',
    },
    { mode: 'outline', variant: 'info', class: 'bg-transparent border-info-400 text-info-600' },
    {
      mode: 'outline',
      variant: 'light',
      class: 'bg-transparent border-default-200 text-default-500',
    },
    {
      mode: 'outline',
      variant: 'dark',
      class: 'bg-transparent border-default-700 text-default-800',
    },
    {
      mode: 'outline',
      variant: 'muted',
      class: 'bg-transparent border-default-300 text-default-400',
    },
    // ── ghost ──
    {
      mode: 'ghost',
      variant: 'default',
      class: 'bg-transparent border-transparent text-default-700',
    },
    {
      mode: 'ghost',
      variant: 'primary',
      class: 'bg-transparent border-transparent text-primary-600',
    },
    {
      mode: 'ghost',
      variant: 'secondary',
      class: 'bg-transparent border-transparent text-default-700',
    },
    {
      mode: 'ghost',
      variant: 'success',
      class: 'bg-transparent border-transparent text-success-600',
    },
    {
      mode: 'ghost',
      variant: 'warning',
      class: 'bg-transparent border-transparent text-warning-600',
    },
    {
      mode: 'ghost',
      variant: 'danger',
      class: 'bg-transparent border-transparent text-danger-600',
    },
    { mode: 'ghost', variant: 'info', class: 'bg-transparent border-transparent text-info-600' },
    {
      mode: 'ghost',
      variant: 'light',
      class: 'bg-transparent border-transparent text-default-400',
    },
    { mode: 'ghost', variant: 'dark', class: 'bg-transparent border-transparent text-default-800' },
    {
      mode: 'ghost',
      variant: 'muted',
      class: 'bg-transparent border-transparent text-default-400',
    },
  ],
  defaultVariants: {
    variant: 'default',
    mode: 'solid',
    size: 'sm',
  },
})

export type BadgeVariant = NonNullable<VariantProps<typeof badge>['variant']>
export type BadgeMode = NonNullable<VariantProps<typeof badge>['mode']>
export type BadgeSize = NonNullable<VariantProps<typeof badge>['size']>
