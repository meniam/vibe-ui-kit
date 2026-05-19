/**
 * SelectSeparator — a horizontal divider between groups of options.
 *
 * @example
 *   <SelectItem value="a">Option A</SelectItem>
 *   <SelectSeparator />
 *   <SelectItem value="b">Option B</SelectItem>
 */
import * as RadixSelect from '@radix-ui/react-select'
import * as React from 'react'

import { selectSeparator } from './Select.variants'

import { cn } from '@/lib/utils'

export type SelectSeparatorProps = React.ComponentPropsWithoutRef<typeof RadixSelect.Separator>

export function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return <RadixSelect.Separator className={cn(selectSeparator(), className)} {...props} />
}

SelectSeparator.displayName = 'SelectSeparator'
