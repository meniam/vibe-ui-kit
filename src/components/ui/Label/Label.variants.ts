import { tv, type VariantProps } from '@/lib/tv'

export const label = tv({
  base: [
    'inline-flex items-center gap-0.5 font-medium text-default-700 leading-none',
    'select-none transition-colors',
  ],
  variants: {
    size: {
      xs: 'text-xs',
      sm: 'text-sm',
      md: 'text-md',
      lg: 'text-lg',
      xl: 'text-xl',
    },
    required: {
      true: "after:content-['*'] after:ml-0.5 after:text-danger-500",
      false: '',
    },
    disabled: {
      true: 'text-default-400 cursor-not-allowed',
      false: '',
    },
  },
  compoundVariants: [
    {
      disabled: true,
      required: true,
      class: 'after:text-default-400',
    },
  ],
  defaultVariants: {
    size: 'md',
    required: false,
    disabled: false,
  },
})

export type LabelSize = NonNullable<VariantProps<typeof label>['size']>
