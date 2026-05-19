import { tv, type VariantProps } from '@/lib/tv'

// ── Content panel ─────────────────────────────────────────────────────────────

export const dropdownMenuContent = tv({
  base: [
    'z-50 min-w-32 overflow-x-hidden overflow-y-auto rounded-lg bg-white p-1 shadow-md',
    'ring-1 ring-default-200 duration-100',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2',
    'data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
    'data-[state=closed]:overflow-hidden',
  ],
})

export const dropdownMenuSubContent = tv({
  base: [
    'z-50 min-w-24 overflow-hidden rounded-lg bg-white p-1 shadow-lg',
    'ring-1 ring-default-200 duration-100',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2',
    'data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
  ],
})

// ── Items ─────────────────────────────────────────────────────────────────────

export const dropdownMenuItem = tv({
  base: [
    'group/item relative flex cursor-default select-none items-center gap-1.5 rounded-md',
    'px-1.5 py-1 text-sm text-default-800 outline-none',
    'focus:bg-default-100 focus:text-default-900',
    'data-disabled:pointer-events-none data-disabled:opacity-50',
    'data-[inset=true]:pl-7',
    'data-[variant=destructive]:text-danger-600',
    'data-[variant=destructive]:focus:bg-danger-50 data-[variant=destructive]:focus:text-danger-700',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
  ],
})

export const dropdownMenuCheckboxItem = tv({
  base: [
    'relative flex cursor-default select-none items-center gap-1.5 rounded-md',
    'py-1 pl-1.5 pr-8 text-sm text-default-800 outline-none',
    'focus:bg-default-100 focus:text-default-900',
    'data-disabled:pointer-events-none data-disabled:opacity-50',
    'data-[inset=true]:pl-7',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
  ],
})

export const dropdownMenuRadioItem = tv({
  base: [
    'relative flex cursor-default select-none items-center gap-1.5 rounded-md',
    'py-1 pl-1.5 pr-8 text-sm text-default-800 outline-none',
    'focus:bg-default-100 focus:text-default-900',
    'data-disabled:pointer-events-none data-disabled:opacity-50',
    'data-[inset=true]:pl-7',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
  ],
})

export const dropdownMenuItemIndicator = tv({
  base: 'pointer-events-none absolute right-2 flex items-center justify-center',
})

export const dropdownMenuSubTrigger = tv({
  base: [
    'flex cursor-default select-none items-center gap-1.5 rounded-md',
    'px-1.5 py-1 text-sm text-default-800 outline-none',
    'focus:bg-default-100 focus:text-default-900',
    'data-[state=open]:bg-default-100 data-[state=open]:text-default-900',
    'data-[inset=true]:pl-7',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
  ],
})

// ── Label / separator / shortcut ──────────────────────────────────────────────

export const dropdownMenuLabel = tv({
  base: 'px-1.5 py-1 text-xs font-medium text-default-500 data-[inset=true]:pl-7',
})

export const dropdownMenuSeparator = tv({
  base: '-mx-1 my-1 h-px bg-default-200',
})

export const dropdownMenuShortcut = tv({
  base: ['ml-auto text-xs tracking-widest text-default-500', 'group-focus/item:text-default-700'],
})
