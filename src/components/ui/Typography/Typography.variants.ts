import { tv, type VariantProps } from '@/lib/tv'

export const typography = tv({
  base: 'text-default-900',
  variants: {
    variant: {
      h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight',
      h2: 'scroll-m-20 text-3xl font-semibold tracking-tight',
      h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
      h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
      h5: 'scroll-m-20 text-lg font-semibold tracking-tight',
      h6: 'scroll-m-20 text-base font-semibold tracking-tight',
      p: 'text-base leading-7',
      lead: 'text-xl text-default-600 leading-7',
      large: 'text-lg font-semibold',
      small: 'text-sm font-medium leading-none',
      muted: 'text-sm text-default-500',
      code: 'relative rounded bg-default-100 px-1.5 py-1 font-mono text-sm font-semibold text-default-800',
      blockquote: 'mt-6 border-l-2 border-default-300 pl-6 italic text-default-700',
    },
  },
  defaultVariants: {
    variant: 'p',
  },
})

export type TypographyVariant = NonNullable<VariantProps<typeof typography>['variant']>
