import { tv, type VariantProps } from '@/lib/tv'

export const buttonGroup = tv({
  base: [
    'inline-flex',
    '[&>*:not(:first-child):not(:last-child)]:rounded-none',
    '[&>*:first-child:not(:last-child)]:rounded-r-none',
    '[&>*:last-child:not(:first-child)]:rounded-l-none',
    '[&>*:not(:first-child)]:-ml-px',
    '[&>*:hover]:z-10 [&>*:focus-visible]:z-10 [&>*:focus]:z-10',
    '[&>*]:relative',
  ],
  variants: {
    orientation: {
      horizontal: 'flex-row',
      vertical: [
        'flex-col',
        '[&>*:not(:first-child):not(:last-child)]:rounded-none',
        '[&>*:first-child:not(:last-child)]:rounded-b-none [&>*:first-child:not(:last-child)]:rounded-r-md',
        '[&>*:last-child:not(:first-child)]:rounded-t-none [&>*:last-child:not(:first-child)]:rounded-l-md',
        '[&>*:not(:first-child)]:-mt-px [&>*:not(:first-child)]:ml-0',
      ],
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

export type ButtonGroupOrientation = NonNullable<VariantProps<typeof buttonGroup>['orientation']>
