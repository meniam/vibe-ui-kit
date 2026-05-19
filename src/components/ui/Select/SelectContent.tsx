/**
 * SelectContent — the dropdown panel containing the select options.
 *
 * position: popper | item-aligned (Default: popper)
 *
 * @example
 *   <SelectContent>
 *     <SelectItem value="one">One</SelectItem>
 *     <SelectItem value="two">Two</SelectItem>
 *   </SelectContent>
 */
import * as RadixSelect from '@radix-ui/react-select'
import * as React from 'react'

import { selectContent, selectViewport } from './Select.variants'
import { SelectScrollUpButton, SelectScrollDownButton } from './SelectScrollButtons'

import { cn } from '@/lib/utils'

export interface SelectContentProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixSelect.Content>,
  'asChild'
> {
  position?: 'popper' | 'item-aligned'
}

export function SelectContent({
  className,
  children,
  position = 'popper',
  ...props
}: SelectContentProps) {
  return (
    <RadixSelect.Portal>
      <RadixSelect.Content
        className={cn(
          selectContent(),
          position === 'popper' &&
            'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
          className,
        )}
        position={position}
        {...props}
      >
        <SelectScrollUpButton />
        <RadixSelect.Viewport
          className={cn(
            selectViewport(),
            position === 'popper' &&
              'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]',
          )}
        >
          {children}
        </RadixSelect.Viewport>
        <SelectScrollDownButton />
      </RadixSelect.Content>
    </RadixSelect.Portal>
  )
}

SelectContent.displayName = 'SelectContent'
