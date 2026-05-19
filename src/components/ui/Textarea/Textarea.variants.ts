import { tv, type VariantProps } from '@/lib/tv'

export const textarea = tv({
  base: [
    'w-full rounded-md border bg-white text-default-900 shadow-xs',
    'placeholder:text-default-400',
    'transition-[border-color_200ms,box-shadow_200ms]',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'read-only:bg-default-50 read-only:text-default-600 read-only:focus-visible:ring-0',
  ],
  variants: {
    variant: {
      default: 'border-default-200 focus:border-default-200 focus-visible:ring-default-500',
      muted:
        'border-default-200 bg-default-50 text-default-500 focus:border-default-400 focus-visible:ring-default-400',
      info: 'border-info-300 focus:border-info-500 focus-visible:ring-info-500',
      success: 'border-success-300 focus:border-success-500 focus-visible:ring-success-500',
      warning: 'border-warning-300 focus:border-warning-500 focus-visible:ring-warning-500',
      danger: 'border-danger-300 focus:border-danger-500 focus-visible:ring-danger-500',
    },
    size: {
      xs: 'px-2 py-2 text-xs min-h-16',
      sm: 'px-2.5 py-2 text-sm min-h-20',
      md: 'px-3 py-2.5 text-md min-h-24',
      lg: 'px-3 py-3 text-lg min-h-28',
      xl: 'px-4 py-3 text-xl min-h-32',
    },
    resize: {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    resize: 'vertical',
  },
})

export type TextareaVariant = NonNullable<VariantProps<typeof textarea>['variant']>
export type TextareaSize = NonNullable<VariantProps<typeof textarea>['size']>
export type TextareaResize = NonNullable<VariantProps<typeof textarea>['resize']>
