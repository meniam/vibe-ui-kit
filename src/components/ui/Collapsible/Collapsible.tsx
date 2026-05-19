/**
 * Collapsible — раскрывающийся блок на базе Radix UI Collapsible.
 *
 * Составной API:
 *   CollapsibleRoot    — корневой контейнер (управляет состоянием open/closed).
 *   CollapsibleTrigger — кнопка-переключатель (прямой ре-экспорт Radix Trigger).
 *   CollapsibleContent — анимированный контент: slide-down при открытии, slide-up при закрытии.
 *
 * @example
 *   <CollapsibleRoot>
 *     <CollapsibleTrigger>Показать детали</CollapsibleTrigger>
 *     <CollapsibleContent>
 *       <p>Скрытое содержимое</p>
 *     </CollapsibleContent>
 *   </CollapsibleRoot>
 */
import * as RadixCollapsible from '@radix-ui/react-collapsible'
import * as React from 'react'

import { collapsibleContent } from './Collapsible.variants'

import { cn } from '@/lib/utils'

// ── Primitives ────────────────────────────────────────────────────────────────

const CollapsibleRoot = RadixCollapsible.Root
CollapsibleRoot.displayName = 'CollapsibleRoot'

const CollapsibleTrigger = RadixCollapsible.Trigger
CollapsibleTrigger.displayName = 'CollapsibleTrigger'

// ── Content ───────────────────────────────────────────────────────────────────

export type CollapsibleContentProps = React.ComponentPropsWithoutRef<
  typeof RadixCollapsible.Content
>

function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
  return <RadixCollapsible.Content className={cn(collapsibleContent(), className)} {...props} />
}

CollapsibleContent.displayName = 'CollapsibleContent'

export { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent }
