/**
 * Popover — всплывающая панель с произвольным содержимым (на основе Radix UI Popover).
 *
 * Составной API:
 *   PopoverRoot — корневой контейнер управления состоянием открыт/закрыт.
 *   PopoverTrigger — элемент, по клику на который открывается Popover.
 *   PopoverContent — содержимое панели; рендерится через Portal.
 *   PopoverClose — кнопка закрытия внутри панели.
 *   PopoverAnchor — явный якорь позиционирования (альтернатива Trigger).
 *
 * PopoverContent: align (Default: center), sideOffset (Default: 4) управляют позицией.
 *
 * @example
 *   <PopoverRoot>
 *     <PopoverTrigger asChild>
 *       <button>Открыть</button>
 *     </PopoverTrigger>
 *     <PopoverContent>
 *       <p>Содержимое поповера</p>
 *       <PopoverClose>Закрыть</PopoverClose>
 *     </PopoverContent>
 *   </PopoverRoot>
 */
import * as RadixPopover from '@radix-ui/react-popover'
import * as React from 'react'

import { popoverContent } from './Popover.variants'

import { cn } from '@/lib/utils'

const PopoverRoot = RadixPopover.Root
const PopoverTrigger = RadixPopover.Trigger
const PopoverClose = RadixPopover.Close
const PopoverAnchor = RadixPopover.Anchor

export type PopoverContentProps = React.ComponentPropsWithoutRef<typeof RadixPopover.Content>

function PopoverContent({
  className,
  align = 'center',
  sideOffset = 4,
  ...props
}: PopoverContentProps) {
  return (
    <RadixPopover.Portal>
      <RadixPopover.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(popoverContent(), className)}
        {...props}
      />
    </RadixPopover.Portal>
  )
}

PopoverContent.displayName = 'PopoverContent'

export { PopoverRoot, PopoverTrigger, PopoverClose, PopoverAnchor, PopoverContent }
