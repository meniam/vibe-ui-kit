import { tv, type VariantProps } from '@/lib/tv'

export const avatarRoot = tv({
  base: 'relative inline-flex shrink-0 overflow-hidden rounded-full',
  variants: {
    size: {
      xs: 'h-6 w-6',
      sm: 'h-8 w-8',
      md: 'h-10 w-10',
      lg: 'h-12 w-12',
      xl: 'h-16 w-16',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export const avatarImage = tv({
  base: 'aspect-square h-full w-full object-cover',
})

export const avatarFallback = tv({
  base: 'flex h-full w-full items-center justify-center rounded-full font-medium uppercase',
  variants: {
    variant: {
      default: 'bg-default-200 text-default-700',
      primary: 'bg-primary-100 text-primary-700',
      secondary: 'bg-default-300 text-default-800',
      success: 'bg-success-100 text-success-700',
      warning: 'bg-warning-100 text-warning-700',
      danger: 'bg-danger-100 text-danger-700',
      info: 'bg-info-100 text-info-700',
      light: 'bg-default-50 text-default-500',
      dark: 'bg-default-800 text-white',
      muted: 'bg-default-100 text-default-400',
    },
    size: {
      xs: 'text-xs',
      sm: 'text-sm',
      md: 'text-md',
      lg: 'text-lg',
      xl: 'text-xl',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

export type AvatarVariant = NonNullable<VariantProps<typeof avatarFallback>['variant']>
export type AvatarSize = NonNullable<VariantProps<typeof avatarRoot>['size']>
