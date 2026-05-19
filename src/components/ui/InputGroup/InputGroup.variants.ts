import { tv, type VariantProps } from '@/lib/tv'

// ── Wrapper ───────────────────────────────────────────────────────────────────

export const inputGroup = tv({
  base: [
    'relative flex flex-wrap w-full min-w-0 items-center',
    'border rounded-lg overflow-hidden',
    'transition-colors duration-200',
    'focus-within:ring-1',
    'focus-within:border-[rgba(140,152,164,0.25)]',
    'focus-within:shadow-[0_0_0.375rem_0_rgba(140,152,164,0.15)]',
    'has-[:disabled]:bg-default-100 has-[:disabled]:opacity-60 has-[:disabled]:cursor-not-allowed',
  ],
  variants: {
    variant: {
      default: 'border-default-200 focus-within:ring-default-500',
      muted: 'border-default-200 bg-default-50 focus-within:ring-default-400',
      info: 'border-info-300 focus-within:ring-info-500',
      success: 'border-success-300 focus-within:ring-success-500',
      warning: 'border-warning-300 focus-within:ring-warning-500',
      danger: 'border-danger-300 focus-within:ring-danger-500',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

// ── Addon ─────────────────────────────────────────────────────────────────────

export const inputGroupAddon = tv({
  base: 'flex cursor-text items-center justify-center select-none self-stretch text-default-400',
  variants: {
    align: {
      'inline-start': 'order-first px-2',
      'inline-end': 'order-last px-2',
      'block-start': 'order-first w-full justify-start border-b border-default-200 px-3 py-1.5',
      'block-end': 'order-last w-full justify-start border-t border-default-200 px-3 py-1.5',
    },
  },
  defaultVariants: {
    align: 'inline-start',
  },
})

// ── Input ─────────────────────────────────────────────────────────────────────

export const inputGroupInput = tv({
  base: [
    'flex-1 min-w-0 bg-transparent outline-none border-0',
    'text-default-700 placeholder:text-default-400',
    'disabled:cursor-not-allowed disabled:text-default-400',
  ],
  variants: {
    size: {
      xs: 'h-8 px-2 py-2 text-xs leading-none',
      sm: 'h-9 px-2.5 py-2 text-sm leading-none',
      md: 'h-10 px-3 py-2.5 text-md leading-none',
      lg: 'h-11 px-3 py-3 text-lg leading-none',
      xl: 'h-12 px-4 py-3 text-xl leading-none',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

// ── Textarea ──────────────────────────────────────────────────────────────────

export const inputGroupTextarea = tv({
  base: [
    'flex-1 min-w-0 w-full bg-transparent outline-none border-0 resize-none py-2',
    'text-default-700 placeholder:text-default-400',
    'disabled:cursor-not-allowed disabled:text-default-400',
  ],
  variants: {
    size: {
      xs: 'px-2 text-xs',
      sm: 'px-2.5 text-sm',
      md: 'px-3 text-md',
      lg: 'px-3 text-lg',
      xl: 'px-4 text-xl',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

// ── Types ─────────────────────────────────────────────────────────────────────

export type InputGroupVariant = NonNullable<VariantProps<typeof inputGroup>['variant']>
export type InputGroupAddonAlign = NonNullable<VariantProps<typeof inputGroupAddon>['align']>
export type InputGroupInputSize = NonNullable<VariantProps<typeof inputGroupInput>['size']>
