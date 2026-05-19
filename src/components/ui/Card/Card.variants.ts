import { tv, type VariantProps } from '@/lib/tv'

export const card = tv({
  base: 'rounded-xl bg-white text-default-900',
  variants: {
    variant: {
      default: 'border border-default-200 shadow-sm',
      ghost: 'border-0 shadow-none',
      raised: 'border border-default-200 shadow-md',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export const cardHeader = tv({
  base: 'flex flex-col gap-1.5 p-6',
})

export const cardTitle = tv({
  base: 'text-base font-semibold leading-none tracking-tight',
})

export const cardDescription = tv({
  base: 'text-sm text-default-500',
})

export const cardContent = tv({
  base: 'p-6 pt-0',
})

export const cardFooter = tv({
  base: 'flex items-center p-6 pt-0',
})

export type CardVariant = NonNullable<VariantProps<typeof card>['variant']>
