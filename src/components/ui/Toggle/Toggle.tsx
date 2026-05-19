/**
 * Toggle — кнопка с состоянием вкл/выкл на основе Radix UI Toggle.
 *
 * variant: default | primary | secondary | success | warning | danger | info | light | dark | muted (Default: default)
 * mode: solid | outline | ghost (Default: outline)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * Активное состояние управляется через data-[state=on]. Поддерживает иконки через
 * startIcon / endIcon с data-icon="true". Управляемый режим: pressed + onPressedChange.
 *
 * @example
 *   <Toggle variant="primary" mode="outline" size="md">
 *     Жирный
 *   </Toggle>
 */
import * as RadixToggle from '@radix-ui/react-toggle'
import * as React from 'react'

import { toggle, type ToggleMode, type ToggleSize, type ToggleVariant } from './Toggle.variants'

import { cn } from '@/lib/utils'

export interface ToggleProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixToggle.Root>,
  'asChild'
> {
  variant?: ToggleVariant
  mode?: ToggleMode
  size?: ToggleSize
}

function Toggle({
  variant = 'default',
  mode = 'outline',
  size = 'md',
  className,
  ...props
}: ToggleProps) {
  return <RadixToggle.Root className={cn(toggle({ variant, mode, size }), className)} {...props} />
}

Toggle.displayName = 'Toggle'

export { Toggle }
