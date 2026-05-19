import { tv, type VariantProps } from '@/lib/tv'

export const tooltipContent = tv({
  base: [
    'z-50 max-w-64 rounded-md px-3 py-1.5 text-xs font-normal leading-5 break-words',
    'shadow-lg',
    // animation via Radix data-state
    'origin-[--radix-tooltip-content-transform-origin]',
    'transition-all duration-100 ease-out',
    'data-[state=delayed-open]:opacity-100 data-[state=delayed-open]:scale-100',
    'data-[state=instant-open]:opacity-100 data-[state=instant-open]:scale-100',
    'data-[state=closed]:opacity-0 data-[state=closed]:scale-90',
  ],
  variants: {
    view: {
      default: 'bg-default-700 text-slate-50 opacity-90',
      info: 'bg-primary-600 text-white',
      success: 'bg-success-600 text-white',
      warning: 'bg-warning-600 text-white',
      danger: 'bg-danger-600 text-white',
      muted: 'bg-default-500 text-white',
    },
  },
  defaultVariants: {
    view: 'default',
  },
})

export const tooltipArrow = tv({
  base: 'fill-current',
  variants: {
    view: {
      default: 'text-default-700',
      info: 'text-primary-600',
      success: 'text-success-600',
      warning: 'text-warning-600',
      danger: 'text-danger-600',
      muted: 'text-default-500',
    },
  },
  defaultVariants: {
    view: 'default',
  },
})

export type TooltipView = NonNullable<VariantProps<typeof tooltipContent>['view']>
