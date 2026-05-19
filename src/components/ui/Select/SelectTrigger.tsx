/**
 * SelectTrigger — the trigger button for the Select dropdown.
 *
 * variant: default | muted | info | success | warning | danger (Default: default)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * @example
 *   <SelectTrigger variant="default" size="md">
 *     <SelectValue placeholder="Choose..." />
 *   </SelectTrigger>
 */
import * as RadixSelect from '@radix-ui/react-select'
import * as React from 'react'

import { ChevronDownIcon } from './Select.icons'
import { selectTrigger, type SelectSize, type SelectVariant } from './Select.variants'

import { cn } from '@/lib/utils'

export interface SelectTriggerProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixSelect.Trigger>,
  'asChild'
> {
  variant?: SelectVariant
  size?: SelectSize
}

export function SelectTrigger({
  variant,
  size,
  className,
  children,
  ...props
}: SelectTriggerProps) {
  return (
    <RadixSelect.Trigger className={cn(selectTrigger({ variant, size }), className)} {...props}>
      {children}
      <RadixSelect.Icon asChild>
        <ChevronDownIcon />
      </RadixSelect.Icon>
    </RadixSelect.Trigger>
  )
}

SelectTrigger.displayName = 'SelectTrigger'
