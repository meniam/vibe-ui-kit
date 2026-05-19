/**
 * Checkbox — флажок на базе Radix UI Checkbox с поддержкой состояния `indeterminate`.
 *
 * variant: default | primary | success | warning | danger (Default: primary)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * При `checked="indeterminate"` отображается иконка минуса вместо галочки.
 * Поддерживает все пропы Radix `Checkbox.Root`, кроме `asChild`.
 *
 * @example
 *   <Checkbox variant="primary" size="md" checked={checked} onCheckedChange={setChecked} />
 */
import * as RadixCheckbox from '@radix-ui/react-checkbox'
import * as React from 'react'

import {
  checkboxIndicator,
  checkboxRoot,
  type CheckboxSize,
  type CheckboxVariant,
} from './Checkbox.variants'

import { cn } from '@/lib/utils'

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
      clipRule="evenodd"
    />
  </svg>
)

const MinusIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" />
  </svg>
)

export interface CheckboxProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixCheckbox.Root>,
  'asChild'
> {
  variant?: CheckboxVariant
  size?: CheckboxSize
}

function Checkbox({ variant = 'primary', size = 'md', className, ...props }: CheckboxProps) {
  return (
    <RadixCheckbox.Root className={cn(checkboxRoot({ variant, size }), className)} {...props}>
      <RadixCheckbox.Indicator className={cn(checkboxIndicator({ size }))}>
        {props.checked === 'indeterminate' ? <MinusIcon /> : <CheckIcon />}
      </RadixCheckbox.Indicator>
    </RadixCheckbox.Root>
  )
}

Checkbox.displayName = 'Checkbox'

export { Checkbox }
