/**
 * Dialog — модальное диалоговое окно на базе Radix UI Dialog.
 *
 * Составной API:
 *   DialogRoot        — корневой контейнер (управляет состоянием open).
 *   DialogTrigger     — элемент, открывающий диалог.
 *   DialogContent     — тело диалога; рендерится через Portal поверх Overlay.
 *                       size: sm | md | lg | xl | full (Default: md).
 *                       showClose: показывать кнопку закрытия (Default: true).
 *   DialogOverlay     — затемнённый фон.
 *   DialogHeader      — верхняя секция для заголовка и описания.
 *   DialogTitle       — заголовок диалога (обязателен для доступности).
 *   DialogDescription — вспомогательное описание под заголовком.
 *   DialogFooter      — нижняя секция для кнопок действий.
 *   DialogClose       — кнопка закрытия.
 *
 * @example
 *   <DialogRoot>
 *     <DialogTrigger asChild><Button>Открыть</Button></DialogTrigger>
 *     <DialogContent size="md">
 *       <DialogHeader>
 *         <DialogTitle>Подтверждение</DialogTitle>
 *         <DialogDescription>Это действие нельзя отменить.</DialogDescription>
 *       </DialogHeader>
 *       <DialogFooter>
 *         <Button variant="danger">Удалить</Button>
 *       </DialogFooter>
 *     </DialogContent>
 *   </DialogRoot>
 */
import * as RadixDialog from '@radix-ui/react-dialog'
import * as React from 'react'

import {
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogFooter,
  dialogHeader,
  dialogOverlay,
  dialogTitle,
  type DialogSize,
} from './Dialog.variants'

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

const DialogRoot = RadixDialog.Root
const DialogTrigger = RadixDialog.Trigger
const DialogPortal = RadixDialog.Portal
const DialogClose = RadixDialog.Close

export type DialogOverlayProps = React.ComponentPropsWithoutRef<typeof RadixDialog.Overlay>

function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  return <RadixDialog.Overlay className={cn(dialogOverlay(), className)} {...props} />
}

DialogOverlay.displayName = 'DialogOverlay'

export interface DialogContentProps extends React.ComponentPropsWithoutRef<
  typeof RadixDialog.Content
> {
  size?: DialogSize
  showClose?: boolean
}

function DialogContent({
  size,
  showClose = true,
  className,
  children,
  ...props
}: DialogContentProps) {
  return (
    <RadixDialog.Portal>
      <DialogOverlay />
      <RadixDialog.Content className={cn(dialogContent({ size }), className)} {...props}>
        {children}
        {showClose && (
          <RadixDialog.Close className={cn(dialogClose())}>
            <XIcon />
            <span className="sr-only">Закрыть</span>
          </RadixDialog.Close>
        )}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  )
}

DialogContent.displayName = 'DialogContent'

export type DialogHeaderProps = React.HTMLAttributes<HTMLDivElement>

function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div className={cn(dialogHeader(), className)} {...props} />
}

DialogHeader.displayName = 'DialogHeader'

export type DialogFooterProps = React.HTMLAttributes<HTMLDivElement>

function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div className={cn(dialogFooter(), className)} {...props} />
}

DialogFooter.displayName = 'DialogFooter'

export type DialogTitleProps = React.ComponentPropsWithoutRef<typeof RadixDialog.Title>

function DialogTitle({ className, ...props }: DialogTitleProps) {
  return <RadixDialog.Title className={cn(dialogTitle(), className)} {...props} />
}

DialogTitle.displayName = 'DialogTitle'

export type DialogDescriptionProps = React.ComponentPropsWithoutRef<typeof RadixDialog.Description>

function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return <RadixDialog.Description className={cn(dialogDescription(), className)} {...props} />
}

DialogDescription.displayName = 'DialogDescription'

export {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
