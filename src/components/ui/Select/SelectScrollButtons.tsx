/**
 * SelectScrollUpButton and SelectScrollDownButton — scroll indicators
 * for long select dropdowns.
 */
import * as RadixSelect from '@radix-ui/react-select'
import * as React from 'react'

import { ChevronUpIcon, ChevronDownIcon } from './Select.icons'
import { selectScrollButton } from './Select.variants'

import { cn } from '@/lib/utils'

export function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixSelect.ScrollUpButton>) {
  return (
    <RadixSelect.ScrollUpButton className={cn(selectScrollButton(), className)} {...props}>
      <ChevronUpIcon />
    </RadixSelect.ScrollUpButton>
  )
}

SelectScrollUpButton.displayName = 'SelectScrollUpButton'

export function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixSelect.ScrollDownButton>) {
  return (
    <RadixSelect.ScrollDownButton className={cn(selectScrollButton(), className)} {...props}>
      <ChevronDownIcon />
    </RadixSelect.ScrollDownButton>
  )
}

SelectScrollDownButton.displayName = 'SelectScrollDownButton'
