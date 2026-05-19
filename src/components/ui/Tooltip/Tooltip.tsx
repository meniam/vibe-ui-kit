/**
 * Tooltip — всплывающая подсказка на основе Radix UI Tooltip.
 *
 * view: default | info | success | warning | danger | muted (Default: default)
 *
 * Доступны два API:
 * 1. Простой враппер `Tooltip` — принимает content и children, собирает всё внутри.
 * 2. Составной API для тонкой настройки:
 *   TooltipProvider — провайдер задержки (delayDuration=200); один раз в корне или группе
 *   TooltipRoot — корневой контейнер (Radix Tooltip.Root)
 *   TooltipTrigger — элемент-якорь
 *   TooltipContent — панель подсказки; view определяет цвет; showArrow добавляет стрелку
 *
 * @example
 *   <TooltipProvider>
 *     <Tooltip content="Подсказка" view="default" side="top" showArrow>
 *       <button>Наведи</button>
 *     </Tooltip>
 *   </TooltipProvider>
 */
import * as RadixTooltip from '@radix-ui/react-tooltip'
import * as React from 'react'

import { tooltipArrow, tooltipContent, type TooltipView } from './Tooltip.variants'

import { cn } from '@/lib/utils'

// ── Provider ──────────────────────────────────────────────────────────────────

export interface TooltipProviderProps {
  children: React.ReactNode
  delayDuration?: number
  skipDelayDuration?: number
}

function TooltipProvider({
  children,
  delayDuration = 200,
  skipDelayDuration = 100,
}: TooltipProviderProps) {
  return (
    <RadixTooltip.Provider delayDuration={delayDuration} skipDelayDuration={skipDelayDuration}>
      {children}
    </RadixTooltip.Provider>
  )
}

TooltipProvider.displayName = 'TooltipProvider'

// ── Primitives (composable API) ───────────────────────────────────────────────

const TooltipRoot = RadixTooltip.Root
const TooltipTrigger = RadixTooltip.Trigger
TooltipTrigger.displayName = 'TooltipTrigger'

export interface TooltipContentProps extends React.ComponentPropsWithoutRef<
  typeof RadixTooltip.Content
> {
  view?: TooltipView
  showArrow?: boolean
}

function TooltipContent({
  className,
  view = 'default',
  showArrow = false,
  sideOffset = 8,
  children,
  ...props
}: TooltipContentProps) {
  return (
    <RadixTooltip.Portal>
      <RadixTooltip.Content
        sideOffset={sideOffset}
        className={cn(tooltipContent({ view }), className)}
        {...props}
      >
        {showArrow && (
          <RadixTooltip.Arrow className={cn(tooltipArrow({ view }))} width={10} height={5} />
        )}
        {children}
      </RadixTooltip.Content>
    </RadixTooltip.Portal>
  )
}

TooltipContent.displayName = 'TooltipContent'

// ── Simple wrapper API ────────────────────────────────────────────────────────

export interface TooltipProps {
  content: React.ReactNode
  children: React.ReactNode
  view?: TooltipView
  side?: React.ComponentPropsWithoutRef<typeof RadixTooltip.Content>['side']
  sideOffset?: number
  align?: React.ComponentPropsWithoutRef<typeof RadixTooltip.Content>['align']
  showArrow?: boolean
  delayDuration?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

function Tooltip({
  content,
  children,
  view = 'default',
  side = 'top',
  sideOffset = 8,
  align,
  showArrow = false,
  delayDuration,
  open,
  defaultOpen,
  onOpenChange,
}: TooltipProps) {
  const rootProps = {
    ...(open !== undefined && { open }),
    ...(defaultOpen !== undefined && { defaultOpen }),
    ...(onOpenChange !== undefined && { onOpenChange }),
    ...(delayDuration !== undefined && { delayDuration }),
  }

  const contentProps = {
    ...(align !== undefined && { align }),
  }

  return (
    <RadixTooltip.Root {...rootProps}>
      <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
      <TooltipContent
        view={view}
        side={side}
        sideOffset={sideOffset}
        showArrow={showArrow}
        {...contentProps}
      >
        {content}
      </TooltipContent>
    </RadixTooltip.Root>
  )
}

Tooltip.displayName = 'Tooltip'

export { Tooltip, TooltipProvider, TooltipRoot, TooltipTrigger, TooltipContent }
