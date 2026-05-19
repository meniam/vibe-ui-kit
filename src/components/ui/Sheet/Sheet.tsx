/**
 * Sheet — боковая панель (drawer) на основе Radix UI Dialog.
 *
 * side (SheetContent): top | bottom | left | right (Default: right)
 *
 * Составной API:
 *   SheetRoot — корневой контейнер (Radix Dialog.Root)
 *   SheetTrigger — кнопка-открывалка
 *   SheetContent — панель; управляет стороной появления через side; showClose=true добавляет крестик
 *   SheetHeader — блок заголовка (верхняя часть панели)
 *   SheetFooter — блок подвала (нижняя часть панели)
 *   SheetTitle — заголовок (семантический)
 *   SheetDescription — подзаголовок / описание
 *   SheetClose, SheetPortal, SheetOverlay — примитивы Radix для тонкой настройки
 *
 * @example
 *   <SheetRoot>
 *     <SheetTrigger>Открыть</SheetTrigger>
 *     <SheetContent side="right">
 *       <SheetHeader>
 *         <SheetTitle>Заголовок</SheetTitle>
 *       </SheetHeader>
 *     </SheetContent>
 *   </SheetRoot>
 */
import * as RadixDialog from '@radix-ui/react-dialog'
import * as React from 'react'

import {
  sheetClose,
  sheetContent,
  sheetDescription,
  sheetFooter,
  sheetHeader,
  sheetOverlay,
  sheetTitle,
  type SheetSide,
} from './Sheet.variants'

import { cn } from '@/lib/utils'

const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4"
  >
    <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
  </svg>
)

const SheetRoot = RadixDialog.Root
const SheetTrigger = RadixDialog.Trigger
const SheetPortal = RadixDialog.Portal
const SheetClose = RadixDialog.Close

export type SheetOverlayProps = React.ComponentPropsWithoutRef<typeof RadixDialog.Overlay>

function SheetOverlay({ className, ...props }: SheetOverlayProps) {
  return <RadixDialog.Overlay className={cn(sheetOverlay(), className)} {...props} />
}

SheetOverlay.displayName = 'SheetOverlay'

export interface SheetContentProps extends React.ComponentPropsWithoutRef<
  typeof RadixDialog.Content
> {
  side?: SheetSide
  showClose?: boolean
}

function SheetContent({
  side = 'right',
  showClose = true,
  className,
  children,
  ...props
}: SheetContentProps) {
  return (
    <RadixDialog.Portal>
      <SheetOverlay />
      <RadixDialog.Content className={cn(sheetContent({ side }), className)} {...props}>
        {children}
        {showClose && (
          <RadixDialog.Close className={cn(sheetClose())}>
            <XIcon />
            <span className="sr-only">Закрыть</span>
          </RadixDialog.Close>
        )}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  )
}

SheetContent.displayName = 'SheetContent'

export type SheetHeaderProps = React.HTMLAttributes<HTMLDivElement>

function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return <div className={cn(sheetHeader(), className)} {...props} />
}

SheetHeader.displayName = 'SheetHeader'

export type SheetFooterProps = React.HTMLAttributes<HTMLDivElement>

function SheetFooter({ className, ...props }: SheetFooterProps) {
  return <div className={cn(sheetFooter(), className)} {...props} />
}

SheetFooter.displayName = 'SheetFooter'

export type SheetTitleProps = React.ComponentPropsWithoutRef<typeof RadixDialog.Title>

function SheetTitle({ className, ...props }: SheetTitleProps) {
  return <RadixDialog.Title className={cn(sheetTitle(), className)} {...props} />
}

SheetTitle.displayName = 'SheetTitle'

export type SheetDescriptionProps = React.ComponentPropsWithoutRef<typeof RadixDialog.Description>

function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return <RadixDialog.Description className={cn(sheetDescription(), className)} {...props} />
}

SheetDescription.displayName = 'SheetDescription'

export {
  SheetRoot,
  SheetTrigger,
  SheetPortal,
  SheetClose,
  SheetOverlay,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
