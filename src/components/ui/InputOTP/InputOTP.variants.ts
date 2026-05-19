import { tv, type VariantProps } from '@/lib/tv'

export const inputOTPRoot = tv({
  base: 'flex items-center gap-2 has-[:disabled]:opacity-50',
})

export const inputOTPGroup = tv({
  base: 'flex items-center',
})

export const inputOTPSlot = tv({
  base: [
    'relative flex items-center justify-center border-y border-r border-default-300',
    'text-default-900 font-medium shadow-xs transition-all',
    'first:rounded-l-md first:border-l',
    'last:rounded-r-md',
  ],
  variants: {
    variant: {
      default:
        'border-default-300 data-[active=true]:z-10 data-[active=true]:ring-2 data-[active=true]:ring-default-500 data-[active=true]:ring-offset-white data-[active=true]:border-default-400',
      danger:
        'border-danger-300 data-[active=true]:z-10 data-[active=true]:ring-2 data-[active=true]:ring-danger-500 data-[active=true]:ring-offset-white data-[active=true]:border-danger-400',
    },
    size: {
      xs: 'h-6 w-6 text-xs',
      sm: 'h-8 w-8 text-sm',
      md: 'h-10 w-10 text-md',
      lg: 'h-12 w-12 text-lg',
      xl: 'h-14 w-14 text-xl',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

export const inputOTPSeparator = tv({
  base: 'text-default-400',
})

export type InputOTPVariant = NonNullable<VariantProps<typeof inputOTPSlot>['variant']>
export type InputOTPSize = NonNullable<VariantProps<typeof inputOTPSlot>['size']>
