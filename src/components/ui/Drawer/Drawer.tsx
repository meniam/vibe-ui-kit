/**
 * Drawer — выдвижная панель снизу экрана на основе vaul.
 *
 * Составной API:
 *   DrawerRoot       — корневой контейнер (управление открытием)
 *   DrawerTrigger    — элемент-триггер
 *   DrawerClose      — кнопка закрытия
 *   DrawerPortal     — портал для рендера вне DOM-дерева
 *   DrawerContent    — тело панели (включает overlay и handle)
 *   DrawerHeader     — шапка с заголовком и описанием
 *   DrawerFooter     — подвал с кнопками действий
 *   DrawerTitle      — заголовок (доступный)
 *   DrawerDescription — описание (доступное)
 *   DrawerOverlay    — полупрозрачный оверлей
 *   DrawerNestedRoot — вложенный Drawer
 *
 * DrawerContent принимает `showHandle` (Default: true) — показывать ли
 * визуальный индикатор перетаскивания.
 *
 * @example
 *   <DrawerRoot>
 *     <DrawerTrigger>Открыть</DrawerTrigger>
 *     <DrawerContent>
 *       <DrawerHeader>
 *         <DrawerTitle>Заголовок</DrawerTitle>
 *       </DrawerHeader>
 *       <DrawerFooter>
 *         <DrawerClose>Закрыть</DrawerClose>
 *       </DrawerFooter>
 *     </DrawerContent>
 *   </DrawerRoot>
 */
import * as React from 'react'
import { Drawer as VaulDrawer } from 'vaul'

import {
  drawerContent,
  drawerDescription,
  drawerFooter,
  drawerHandle,
  drawerHeader,
  drawerOverlay,
  drawerTitle,
} from './Drawer.variants'

import { cn } from '@/lib/utils'

const DrawerRoot = VaulDrawer.Root
const DrawerTrigger = VaulDrawer.Trigger
const DrawerPortal = VaulDrawer.Portal
const DrawerClose = VaulDrawer.Close
const DrawerNestedRoot = VaulDrawer.NestedRoot

export type DrawerOverlayProps = React.ComponentPropsWithoutRef<typeof VaulDrawer.Overlay>

function DrawerOverlay({ className, ...props }: DrawerOverlayProps) {
  return <VaulDrawer.Overlay className={cn(drawerOverlay(), className)} {...props} />
}

DrawerOverlay.displayName = 'DrawerOverlay'

export interface DrawerContentProps extends React.ComponentPropsWithoutRef<
  typeof VaulDrawer.Content
> {
  showHandle?: boolean
}

function DrawerContent({ showHandle = true, className, children, ...props }: DrawerContentProps) {
  return (
    <VaulDrawer.Portal>
      <DrawerOverlay />
      <VaulDrawer.Content className={cn(drawerContent(), className)} {...props}>
        {showHandle && <div className={cn(drawerHandle())} />}
        {children}
      </VaulDrawer.Content>
    </VaulDrawer.Portal>
  )
}

DrawerContent.displayName = 'DrawerContent'

export type DrawerHeaderProps = React.HTMLAttributes<HTMLDivElement>

function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return <div className={cn(drawerHeader(), className)} {...props} />
}

DrawerHeader.displayName = 'DrawerHeader'

export type DrawerFooterProps = React.HTMLAttributes<HTMLDivElement>

function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return <div className={cn(drawerFooter(), className)} {...props} />
}

DrawerFooter.displayName = 'DrawerFooter'

export type DrawerTitleProps = React.ComponentPropsWithoutRef<typeof VaulDrawer.Title>

function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return <VaulDrawer.Title className={cn(drawerTitle(), className)} {...props} />
}

DrawerTitle.displayName = 'DrawerTitle'

export type DrawerDescriptionProps = React.ComponentPropsWithoutRef<typeof VaulDrawer.Description>

function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return <VaulDrawer.Description className={cn(drawerDescription(), className)} {...props} />
}

DrawerDescription.displayName = 'DrawerDescription'

export {
  DrawerRoot,
  DrawerTrigger,
  DrawerPortal,
  DrawerClose,
  DrawerNestedRoot,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}
