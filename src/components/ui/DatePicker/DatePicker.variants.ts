import { tv, type VariantProps } from '@/lib/tv'

export const datePickerTrigger = tv({
  base: [
    'flex h-10 w-full items-center justify-start gap-2 rounded-md border border-default-200 bg-white px-3',
    'text-left text-sm',
    'hover:bg-default-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-default-500 focus-visible:ring-offset-0',
    'disabled:cursor-not-allowed disabled:opacity-50',
    '[&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0 [&_svg]:text-default-400',
  ],
  variants: {
    hasValue: {
      true: 'text-default-900',
      false: 'text-default-400',
    },
    variant: {
      default: 'border-default-200',
      danger: 'border-danger-300',
      success: 'border-success-300',
    },
  },
  defaultVariants: {
    hasValue: false,
    variant: 'default',
  },
})

export type DatePickerVariant = NonNullable<VariantProps<typeof datePickerTrigger>['variant']>
