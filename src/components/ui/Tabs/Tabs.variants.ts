import { tv, type VariantProps } from '@/lib/tv'

export const tabsList = tv({
  base: 'inline-flex items-center',
  variants: {
    mode: {
      underline: 'gap-0 border-b border-default-200 rounded-none bg-transparent w-full',
      solid: 'rounded-md bg-default-100 p-1 gap-0',
      pill: 'gap-1 bg-transparent',
    },
  },
  defaultVariants: {
    mode: 'solid',
  },
})

export const tabsTrigger = tv({
  base: [
    'inline-flex items-center justify-center whitespace-nowrap font-normal',
    'transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
  ],
  variants: {
    variant: {
      default: 'focus-visible:ring-default-500',
      primary: 'focus-visible:ring-primary-500',
      success: 'focus-visible:ring-success-500',
      danger: 'focus-visible:ring-danger-500',
    },
    mode: {
      underline: [
        'border-b-2 border-transparent rounded-none text-default-500 px-4 py-2 -mb-px',
        'hover:text-default-900',
        'data-[state=active]:text-default-900 data-[state=active]:border-default-900',
      ],
      solid: [
        'rounded-sm text-default-600 px-3 py-1.5',
        'hover:bg-default-200 hover:text-default-900',
        'data-[state=active]:bg-white data-[state=active]:text-default-900 data-[state=active]:shadow-sm',
      ],
      pill: [
        'rounded-full border border-transparent text-default-600 px-3 py-1.5',
        'hover:bg-default-100',
        'data-[state=active]:bg-default-100 data-[state=active]:text-default-900 data-[state=active]:border-default-200',
      ],
    },
    size: {
      xs: 'text-xs h-8',
      sm: 'text-sm h-9',
      md: 'text-md h-10',
      lg: 'text-lg h-11',
      xl: 'text-xl h-12',
    },
  },
  compoundVariants: [
    // underline + variant colors
    {
      mode: 'underline',
      variant: 'primary',
      class: 'data-[state=active]:text-primary-700 data-[state=active]:border-primary-600',
    },
    {
      mode: 'underline',
      variant: 'success',
      class: 'data-[state=active]:text-success-700 data-[state=active]:border-success-600',
    },
    {
      mode: 'underline',
      variant: 'danger',
      class: 'data-[state=active]:text-danger-700 data-[state=active]:border-danger-600',
    },
    // pill + variant colors
    {
      mode: 'pill',
      variant: 'primary',
      class:
        'data-[state=active]:bg-primary-50 data-[state=active]:text-primary-700 data-[state=active]:border-primary-300',
    },
    {
      mode: 'pill',
      variant: 'success',
      class:
        'data-[state=active]:bg-success-50 data-[state=active]:text-success-700 data-[state=active]:border-success-300',
    },
    {
      mode: 'pill',
      variant: 'danger',
      class:
        'data-[state=active]:bg-danger-50 data-[state=active]:text-danger-700 data-[state=active]:border-danger-300',
    },
  ],
  defaultVariants: {
    variant: 'default',
    mode: 'solid',
    size: 'md',
  },
})

export const tabsContent = tv({
  base: 'mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-default-500 focus-visible:ring-offset-2',
})

export type TabsVariant = NonNullable<VariantProps<typeof tabsTrigger>['variant']>
export type TabsMode = NonNullable<VariantProps<typeof tabsTrigger>['mode']>
export type TabsSize = NonNullable<VariantProps<typeof tabsTrigger>['size']>
