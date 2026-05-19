/**
 * SelectItem — an option item within the Select dropdown.
 *
 * Displays a checkmark when selected.
 *
 * @example
 *   <SelectItem value="one">Option One</SelectItem>
 */
import * as RadixSelect from '@radix-ui/react-select'
import * as React from 'react'

import { CheckIcon } from './Select.icons'
import { selectItem, selectItemIndicator } from './Select.variants'

import { cn } from '@/lib/utils'

export type SelectItemProps = Omit<
  React.ComponentPropsWithoutRef<typeof RadixSelect.Item>,
  'asChild'
>

export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <RadixSelect.Item className={cn(selectItem(), className)} {...props}>
      <span className={cn(selectItemIndicator())}>
        <RadixSelect.ItemIndicator>
          <CheckIcon />
        </RadixSelect.ItemIndicator>
      </span>
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
    </RadixSelect.Item>
  )
}

SelectItem.displayName = 'SelectItem'
