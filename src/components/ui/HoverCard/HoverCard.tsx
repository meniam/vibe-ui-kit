/**
 * HoverCard — всплывающая карточка при наведении, на основе Radix UI HoverCard.
 *
 * Составной API:
 *   HoverCardRoot    — корневой контейнер (управление задержками openDelay/closeDelay)
 *   HoverCardTrigger — элемент, при наведении на который открывается карточка
 *   HoverCardContent — тело карточки (Default: align="center", sideOffset=4)
 *
 * @example
 *   <HoverCardRoot>
 *     <HoverCardTrigger asChild>
 *       <a href="#">@username</a>
 *     </HoverCardTrigger>
 *     <HoverCardContent>
 *       <p>Информация о пользователе</p>
 *     </HoverCardContent>
 *   </HoverCardRoot>
 */
import * as RadixHoverCard from '@radix-ui/react-hover-card'
import * as React from 'react'

import { hoverCardContent } from './HoverCard.variants'

import { cn } from '@/lib/utils'

const HoverCardRoot = RadixHoverCard.Root
HoverCardRoot.displayName = 'HoverCardRoot'

const HoverCardTrigger = RadixHoverCard.Trigger
HoverCardTrigger.displayName = 'HoverCardTrigger'

export type HoverCardContentProps = React.ComponentPropsWithoutRef<typeof RadixHoverCard.Content>

function HoverCardContent({
  className,
  align = 'center',
  sideOffset = 4,
  ...props
}: HoverCardContentProps) {
  return (
    <RadixHoverCard.Portal>
      <RadixHoverCard.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(hoverCardContent(), className)}
        {...props}
      />
    </RadixHoverCard.Portal>
  )
}

HoverCardContent.displayName = 'HoverCardContent'

export { HoverCardRoot, HoverCardTrigger, HoverCardContent }
