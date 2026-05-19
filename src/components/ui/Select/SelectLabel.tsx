/**
 * SelectLabel — a non-interactive group label for Select options.
 *
 * @example
 *   <SelectGroup>
 *     <SelectLabel>Group Title</SelectLabel>
 *     <SelectItem value="a">Option A</SelectItem>
 *   </SelectGroup>
 */
import * as RadixSelect from '@radix-ui/react-select'
import * as React from 'react'

import { selectLabel } from './Select.variants'

import { cn } from '@/lib/utils'

export type SelectLabelProps = React.ComponentPropsWithoutRef<typeof RadixSelect.Label>

export function SelectLabel({ className, ...props }: SelectLabelProps) {
  return <RadixSelect.Label className={cn(selectLabel(), className)} {...props} />
}

SelectLabel.displayName = 'SelectLabel'
