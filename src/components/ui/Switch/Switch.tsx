/**
 * Switch — переключатель вкл/выкл на основе Radix UI Switch.
 *
 * variant: default | primary | success | warning | danger (Default: primary)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * Управляемый режим: checked + onCheckedChange. Неуправляемый: defaultChecked.
 * Поддерживает disabled и все нативные пропы <button>.
 *
 * @example
 *   <Switch variant="primary" size="md" defaultChecked />
 */
import * as RadixSwitch from '@radix-ui/react-switch'
import * as React from 'react'

import { switchRoot, switchThumb, type SwitchSize, type SwitchVariant } from './Switch.variants'

import { cn } from '@/lib/utils'

export interface SwitchProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixSwitch.Root>,
  'asChild'
> {
  variant?: SwitchVariant
  size?: SwitchSize
}

function Switch({ variant = 'primary', size = 'md', className, ...props }: SwitchProps) {
  return (
    <RadixSwitch.Root className={cn(switchRoot({ variant, size }), className)} {...props}>
      <RadixSwitch.Thumb className={cn(switchThumb({ size }))} />
    </RadixSwitch.Root>
  )
}

Switch.displayName = 'Switch'

export { Switch }
