/**
 * RadioGroup — группа radio-кнопок (на основе Radix UI RadioGroup).
 *
 * Составной API:
 *   RadioGroupRoot — корневой контейнер; управляет состоянием выбора.
 *   RadioGroupItem — отдельная radio-кнопка.
 *
 * variant (Root / Item): default | primary | success | warning | danger (Default: primary)
 * size (Root / Item): xs | sm | md | lg | xl (Default: md)
 * orientation (Root): vertical | horizontal (Default: vertical)
 *
 * variant и size задаются на Root и автоматически применяются ко всем Item через Context.
 * Item может переопределить их локально через собственные пропы variant / size.
 *
 * @example
 *   <RadioGroupRoot variant="primary" size="md" defaultValue="a">
 *     <RadioGroupItem value="a" id="r-a" />
 *     <RadioGroupItem value="b" id="r-b" />
 *   </RadioGroupRoot>
 */
import * as RadixRadioGroup from '@radix-ui/react-radio-group'
import * as React from 'react'

import {
  radioGroupIndicator,
  radioGroupItem,
  radioGroupRoot,
  type RadioGroupSize,
  type RadioGroupVariant,
} from './RadioGroup.variants'

import { cn } from '@/lib/utils'

// ── Context ───────────────────────────────────────────────────────────────────

interface RadioGroupContextValue {
  variant: RadioGroupVariant
  size: RadioGroupSize
}

const RadioGroupContext = React.createContext<RadioGroupContextValue>({
  variant: 'primary',
  size: 'md',
})

// ── Root ──────────────────────────────────────────────────────────────────────

export interface RadioGroupRootProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixRadioGroup.Root>,
  'orientation'
> {
  variant?: RadioGroupVariant
  size?: RadioGroupSize
  orientation?: 'vertical' | 'horizontal'
}

function RadioGroupRoot({
  variant = 'primary',
  size = 'md',
  orientation = 'vertical',
  className,
  children,
  ...props
}: RadioGroupRootProps) {
  return (
    <RadioGroupContext.Provider value={{ variant, size }}>
      <RadixRadioGroup.Root
        className={cn(radioGroupRoot({ orientation }), className)}
        orientation={orientation}
        {...props}
      >
        {children}
      </RadixRadioGroup.Root>
    </RadioGroupContext.Provider>
  )
}

RadioGroupRoot.displayName = 'RadioGroupRoot'

// ── Item ──────────────────────────────────────────────────────────────────────

export interface RadioGroupItemProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixRadioGroup.Item>,
  'asChild'
> {
  variant?: RadioGroupVariant
  size?: RadioGroupSize
}

function RadioGroupItem({
  variant: variantProp,
  size: sizeProp,
  className,
  ...props
}: RadioGroupItemProps) {
  const ctx = React.useContext(RadioGroupContext)
  const variant = variantProp ?? ctx.variant
  const size = sizeProp ?? ctx.size

  return (
    <RadixRadioGroup.Item className={cn(radioGroupItem({ variant, size }), className)} {...props}>
      <RadixRadioGroup.Indicator className={cn(radioGroupIndicator({ variant, size }))}>
        <span className="rounded-full block" />
      </RadixRadioGroup.Indicator>
    </RadixRadioGroup.Item>
  )
}

RadioGroupItem.displayName = 'RadioGroupItem'

export { RadioGroupRoot, RadioGroupItem }
