import { tv, type VariantProps } from '@/lib/tv'

export const commandRoot = tv({
  base: 'flex h-full w-full flex-col overflow-hidden rounded-md bg-white text-default-900',
})

export const commandInputWrapper = tv({
  base: [
    'flex items-center border-b border-default-200 px-3',
    '[&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0 [&_svg]:text-default-400',
  ],
})

export const commandInput = tv({
  base: [
    'flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none',
    'placeholder:text-default-400',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
})

export const commandList = tv({
  base: 'max-h-[300px] overflow-y-auto overflow-x-hidden',
})

export const commandEmpty = tv({
  base: 'py-6 text-center text-sm text-default-500',
})

export const commandGroup = tv({
  base: [
    'overflow-hidden p-1 text-default-900',
    '[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5',
    '[&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-default-500',
  ],
})

export const commandSeparator = tv({
  base: '-mx-1 h-px bg-default-200',
})

export const commandItem = tv({
  base: [
    'relative flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none',
    'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
    'data-[selected=true]:bg-default-100 data-[selected=true]:text-default-900',
    '[&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0 [&_svg]:pointer-events-none',
  ],
})

export const commandShortcut = tv({
  base: 'ml-auto text-xs tracking-widest text-default-400',
})
