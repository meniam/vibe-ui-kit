import { tv, type VariantProps } from '@/lib/tv'

// ── Input field ───────────────────────────────────────────────────────────────

export const input = tv({
  base: [
    'w-full border border-default-100 rounded-lg transition-colors duration-200',
    'focus:ring-1 form-control-shadow',
    'placeholder:text-default-400',
  ],
  variants: {
    variant: {
      default: 'border-default-200 focus:border-default-200 focus:ring-default-500',
      muted:
        'border-default-200 bg-default-50 text-default-500 focus:border-default-400 focus:ring-default-400',
      info: 'border-info-300 focus:border-info-500 focus:ring-info-500',
      success: 'border-success-300 focus:border-success-500 focus:ring-success-500',
      warning: 'border-warning-300 focus:border-warning-500 focus:ring-warning-500',
      danger: 'border-danger-300 focus:border-danger-500 focus:ring-danger-500',
    },
    size: {
      xs: 'h-8 px-2 py-2 text-xs leading-none',
      sm: 'h-9 px-2.5 py-2 text-sm leading-none',
      md: 'h-10 px-3 py-2.5 text-md leading-none',
      lg: 'h-11 px-3 py-3 text-lg leading-none',
      xl: 'h-12 px-4 py-3 text-xl leading-none',
    },
    mode: {
      default: 'w-full',
      inline: 'w-auto min-w-32',
    },
    disabled: {
      true: 'bg-default-100 text-default-400 cursor-not-allowed opacity-60 border-default-200',
      false: '',
    },
    readonly: {
      true: 'bg-default-50 text-default-600 cursor-default border-default-200',
      false: '',
    },
    material: {
      true: 'peer',
      false: '',
    },
    hasStartIcon: {
      true: 'pl-9',
      false: '',
    },
    hasEndIcon: {
      true: 'pr-9',
      false: '',
    },
  },
  compoundVariants: [
    // inline min-width per size
    { mode: 'inline', size: 'xs', class: 'min-w-20' },
    { mode: 'inline', size: 'sm', class: 'min-w-24' },
    { mode: 'inline', size: 'md', class: 'min-w-32' },
    { mode: 'inline', size: 'lg', class: 'min-w-40' },
    { mode: 'inline', size: 'xl', class: 'min-w-48' },
    // disabled — kill focus ring
    { disabled: true, variant: 'default', class: 'focus:ring-0 focus:border-default-200' },
    { disabled: true, variant: 'muted', class: 'focus:ring-0 focus:border-default-200' },
    { disabled: true, variant: 'info', class: 'focus:ring-0 focus:border-default-200' },
    { disabled: true, variant: 'success', class: 'focus:ring-0 focus:border-default-200' },
    { disabled: true, variant: 'warning', class: 'focus:ring-0 focus:border-default-200' },
    { disabled: true, variant: 'danger', class: 'focus:ring-0 focus:border-default-200' },
    // readonly — kill focus ring; keep colored border for semantic variants
    { readonly: true, variant: 'default', class: 'focus:ring-0 focus:border-default-200' },
    { readonly: true, variant: 'muted', class: 'focus:ring-0 focus:border-default-200' },
    { readonly: true, variant: 'info', class: 'focus:ring-0 focus:border-info-300' },
    { readonly: true, variant: 'success', class: 'focus:ring-0 focus:border-success-300' },
    { readonly: true, variant: 'warning', class: 'focus:ring-0 focus:border-warning-300' },
    { readonly: true, variant: 'danger', class: 'focus:ring-0 focus:border-danger-300' },
  ],
  defaultVariants: {
    variant: 'default',
    size: 'md',
    mode: 'default',
    disabled: false,
    readonly: false,
    material: false,
    hasStartIcon: false,
    hasEndIcon: false,
  },
})

// ── Wrapper ───────────────────────────────────────────────────────────────────

export const inputWrapper = tv({
  base: 'relative',
})

// ── Icon slot ─────────────────────────────────────────────────────────────────

export const inputIconSlot = tv({
  base: 'pointer-events-none absolute top-1/2 -translate-y-1/2 text-default-400',
  variants: {
    position: {
      left: 'left-3',
      right: 'right-3',
    },
  },
  defaultVariants: {
    position: 'left',
  },
})

export const inputIconInner = tv({
  base: 'block h-4 w-4',
})

// ── Material floating label ───────────────────────────────────────────────────

export const materialLabel = tv({
  base: [
    'pointer-events-none absolute cursor-text rounded-md px-1',
    'text-sm text-default-400 transition-all duration-300 ease origin-left',
    'bg-transparent peer-focus:bg-white peer-[:not(:placeholder-shown)]:bg-white',
    'peer-focus:text-default-400 peer-[:not(:placeholder-shown)]:text-default-400',
    'peer-focus:-top-2 peer-focus:left-2.5 peer-focus:scale-90 peer-focus:text-xs',
    'peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-2.5',
    'peer-[:not(:placeholder-shown)]:scale-90 peer-[:not(:placeholder-shown)]:text-xs',
  ],
  variants: {
    size: {
      xs: 'top-1.5',
      sm: 'top-2',
      md: 'top-2',
      lg: 'top-2.5',
      xl: 'top-3',
    },
    hasStartIcon: {
      true: 'left-9',
      false: '',
    },
  },
  compoundVariants: [
    { hasStartIcon: false, size: 'xs', class: 'left-2' },
    { hasStartIcon: false, size: 'sm', class: 'left-2.5' },
    { hasStartIcon: false, size: 'md', class: 'left-2.5' },
    { hasStartIcon: false, size: 'lg', class: 'left-3' },
    { hasStartIcon: false, size: 'xl', class: 'left-4' },
  ],
  defaultVariants: {
    size: 'md',
    hasStartIcon: false,
  },
})

// ── Types ─────────────────────────────────────────────────────────────────────

export type InputVariant = NonNullable<VariantProps<typeof input>['variant']>
export type InputSize = NonNullable<VariantProps<typeof input>['size']>
export type InputMode = NonNullable<VariantProps<typeof input>['mode']>
