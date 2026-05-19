/**
 * AlertDialog — модальный диалог подтверждения действия на базе Radix UI Dialog.
 *
 * Составной API:
 *   AlertDialogRoot        — корневой контейнер (управляет open/onOpenChange)
 *   AlertDialogTrigger     — элемент, открывающий диалог
 *   AlertDialogPortal      — портал для рендера вне DOM-дерева
 *   AlertDialogOverlay     — полупрозрачная подложка с анимацией появления
 *   AlertDialogContent     — контейнер диалога (включает Overlay и Portal)
 *   AlertDialogHeader      — блок заголовка (Title + Description)
 *   AlertDialogFooter      — блок кнопок действий
 *   AlertDialogTitle       — заголовок диалога
 *   AlertDialogDescription — описательный текст
 *   AlertDialogAction      — кнопка подтверждения (закрывает диалог)
 *   AlertDialogCancel      — кнопка отмены (закрывает диалог)
 *
 * Variant / mode / size не предусмотрены — стиль фиксирован.
 *
 * @example
 *   <AlertDialogRoot>
 *     <AlertDialogTrigger>Удалить</AlertDialogTrigger>
 *     <AlertDialogContent>
 *       <AlertDialogHeader>
 *         <AlertDialogTitle>Вы уверены?</AlertDialogTitle>
 *         <AlertDialogDescription>Это действие необратимо.</AlertDialogDescription>
 *       </AlertDialogHeader>
 *       <AlertDialogFooter>
 *         <AlertDialogCancel>Отмена</AlertDialogCancel>
 *         <AlertDialogAction>Удалить</AlertDialogAction>
 *       </AlertDialogFooter>
 *     </AlertDialogContent>
 *   </AlertDialogRoot>
 */
import * as RadixAlertDialog from '@radix-ui/react-alert-dialog'
import * as React from 'react'

import {
  alertDialogContent,
  alertDialogDescription,
  alertDialogFooter,
  alertDialogHeader,
  alertDialogOverlay,
  alertDialogTitle,
} from './AlertDialog.variants'

import { cn } from '@/lib/utils'

const AlertDialogRoot = RadixAlertDialog.Root
AlertDialogRoot.displayName = 'AlertDialogRoot'
const AlertDialogTrigger = RadixAlertDialog.Trigger
AlertDialogTrigger.displayName = 'AlertDialogTrigger'
const AlertDialogPortal = RadixAlertDialog.Portal

export type AlertDialogOverlayProps = React.ComponentPropsWithoutRef<
  typeof RadixAlertDialog.Overlay
>

function AlertDialogOverlay({ className, ...props }: AlertDialogOverlayProps) {
  return <RadixAlertDialog.Overlay className={cn(alertDialogOverlay(), className)} {...props} />
}

AlertDialogOverlay.displayName = 'AlertDialogOverlay'

export type AlertDialogContentProps = React.ComponentPropsWithoutRef<
  typeof RadixAlertDialog.Content
>

function AlertDialogContent({ className, children, ...props }: AlertDialogContentProps) {
  return (
    <RadixAlertDialog.Portal>
      <AlertDialogOverlay />
      <RadixAlertDialog.Content className={cn(alertDialogContent(), className)} {...props}>
        {children}
      </RadixAlertDialog.Content>
    </RadixAlertDialog.Portal>
  )
}

AlertDialogContent.displayName = 'AlertDialogContent'

export type AlertDialogHeaderProps = React.HTMLAttributes<HTMLDivElement>

function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return <div className={cn(alertDialogHeader(), className)} {...props} />
}

AlertDialogHeader.displayName = 'AlertDialogHeader'

export type AlertDialogFooterProps = React.HTMLAttributes<HTMLDivElement>

function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return <div className={cn(alertDialogFooter(), className)} {...props} />
}

AlertDialogFooter.displayName = 'AlertDialogFooter'

export type AlertDialogTitleProps = React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Title>

function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return <RadixAlertDialog.Title className={cn(alertDialogTitle(), className)} {...props} />
}

AlertDialogTitle.displayName = 'AlertDialogTitle'

export type AlertDialogDescriptionProps = React.ComponentPropsWithoutRef<
  typeof RadixAlertDialog.Description
>

function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <RadixAlertDialog.Description className={cn(alertDialogDescription(), className)} {...props} />
  )
}

AlertDialogDescription.displayName = 'AlertDialogDescription'

const AlertDialogAction = RadixAlertDialog.Action
AlertDialogAction.displayName = 'AlertDialogAction'
const AlertDialogCancel = RadixAlertDialog.Cancel
AlertDialogCancel.displayName = 'AlertDialogCancel'

export {
  AlertDialogRoot,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
}
