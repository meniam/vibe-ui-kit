import { tv, type VariantProps } from '@/lib/tv'

export const resizableHandle = tv({
  base: [
    'relative flex w-px items-center justify-center bg-default-200',
    'after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2',
    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-default-500 focus-visible:ring-offset-1',
    'data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full',
    'data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1',
    'data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:-translate-y-1/2',
    'data-[panel-group-direction=vertical]:after:translate-x-0',
  ],
  variants: {
    withHandle: {
      true: '[&[data-panel-group-direction=vertical]>div]:rotate-90',
      false: '',
    },
  },
  defaultVariants: {
    withHandle: false,
  },
})

export type ResizableHandleWithHandle = NonNullable<
  VariantProps<typeof resizableHandle>['withHandle']
>
