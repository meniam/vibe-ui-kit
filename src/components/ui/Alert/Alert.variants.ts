import { tv, type VariantProps } from '@/lib/tv'

export const alertRoot = tv({
  base: [
    'relative w-full rounded-lg border p-4',
    '[&_svg]:absolute [&_svg]:left-4 [&_svg]:top-4 [&_svg]:h-4 [&_svg]:w-4',
    '[&_svg+*]:pl-7',
  ],
  variants: {
    variant: {
      default: 'border-default-200 bg-white text-default-900',
      info: 'border-info-200 bg-info-50 text-info-900 [&_svg]:text-info-600',
      success: 'border-success-200 bg-success-50 text-success-900 [&_svg]:text-success-600',
      warning: 'border-warning-200 bg-warning-50 text-warning-900 [&_svg]:text-warning-600',
      danger: 'border-danger-200 bg-danger-50 text-danger-900 [&_svg]:text-danger-600',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export const alertTitle = tv({
  base: 'mb-1 font-semibold leading-none tracking-tight text-sm',
})

export const alertDescription = tv({
  base: 'text-sm [&_p]:leading-relaxed',
})

export type AlertVariant = NonNullable<VariantProps<typeof alertRoot>['variant']>
