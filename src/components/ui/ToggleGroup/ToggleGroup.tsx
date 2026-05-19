/**
 * ToggleGroup — группа взаимосвязанных кнопок Toggle на основе Radix UI ToggleGroup.
 *
 * size: xs | sm | md | lg | xl (Default: md)
 * orientation: horizontal | vertical (Default: horizontal)
 * type: 'single' | 'multiple' — обязательный проп ToggleGroupRoot
 *
 * size передаётся через React Context — задаётся один раз на ToggleGroupRoot
 * и применяется ко всем ToggleGroupItem автоматически. Можно переопределить на уровне Item.
 *
 * Составной API:
 *   ToggleGroupRoot — корневой контейнер; задаёт type, size и orientation
 *   ToggleGroupItem — отдельная кнопка группы; value обязателен
 *
 * @example
 *   <ToggleGroupRoot type="single" size="md">
 *     <ToggleGroupItem value="left">Л</ToggleGroupItem>
 *     <ToggleGroupItem value="center">Ц</ToggleGroupItem>
 *     <ToggleGroupItem value="right">П</ToggleGroupItem>
 *   </ToggleGroupRoot>
 */
import * as RadixToggleGroup from '@radix-ui/react-toggle-group'
import * as React from 'react'

import { toggleGroupItem, toggleGroupRoot, type ToggleGroupSize } from './ToggleGroup.variants'

import { cn } from '@/lib/utils'

// ── Context ───────────────────────────────────────────────────────────────────

const ToggleGroupContext = React.createContext<{ size: ToggleGroupSize }>({ size: 'md' })

// ── Root ──────────────────────────────────────────────────────────────────────

type ToggleGroupRootSingleProps = React.ComponentPropsWithoutRef<typeof RadixToggleGroup.Root> & {
  type: 'single'
  size?: ToggleGroupSize
  orientation?: 'horizontal' | 'vertical'
}

type ToggleGroupRootMultipleProps = React.ComponentPropsWithoutRef<typeof RadixToggleGroup.Root> & {
  type: 'multiple'
  size?: ToggleGroupSize
  orientation?: 'horizontal' | 'vertical'
}

export type ToggleGroupRootProps = ToggleGroupRootSingleProps | ToggleGroupRootMultipleProps

function ToggleGroupRoot({
  size = 'md',
  orientation = 'horizontal',
  className,
  children,
  ...props
}: ToggleGroupRootProps) {
  return (
    <ToggleGroupContext.Provider value={{ size }}>
      <RadixToggleGroup.Root
        className={cn(toggleGroupRoot({ orientation }), className)}
        orientation={orientation}
        {...props}
      >
        {children}
      </RadixToggleGroup.Root>
    </ToggleGroupContext.Provider>
  )
}

ToggleGroupRoot.displayName = 'ToggleGroupRoot'

// ── Item ──────────────────────────────────────────────────────────────────────

export interface ToggleGroupItemProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixToggleGroup.Item>,
  'asChild'
> {
  size?: ToggleGroupSize
}

function ToggleGroupItem({ size: sizeProp, className, ...props }: ToggleGroupItemProps) {
  const ctx = React.useContext(ToggleGroupContext)
  const size = sizeProp ?? ctx.size

  return <RadixToggleGroup.Item className={cn(toggleGroupItem({ size }), className)} {...props} />
}

ToggleGroupItem.displayName = 'ToggleGroupItem'

export { ToggleGroupRoot, ToggleGroupItem }
