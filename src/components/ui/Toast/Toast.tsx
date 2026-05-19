/**
 * Toast — уведомления на основе Radix UI Toast.
 *
 * variant (Toast): default | success | warning | danger | info (Default: default)
 *
 * Для работы необходимо обернуть приложение в ToastProvider и добавить ToastViewport.
 *
 * Составной API:
 *   ToastProvider — провайдер (Radix Toast.Provider); один раз в корне
 *   ToastViewport — точка рендера уведомлений (фиксированный блок в углу экрана)
 *   Toast — само уведомление; принимает variant
 *   ToastTitle — заголовок уведомления
 *   ToastDescription — описание уведомления
 *   ToastAction — кнопка действия (требует altText для доступности)
 *   ToastClose — кнопка закрытия с иконкой ×
 *
 * @example
 *   <ToastProvider>
 *     <Toast variant="success">
 *       <ToastTitle>Сохранено</ToastTitle>
 *       <ToastDescription>Данные успешно обновлены.</ToastDescription>
 *       <ToastClose />
 *     </Toast>
 *     <ToastViewport />
 *   </ToastProvider>
 */
import * as RadixToast from '@radix-ui/react-toast'
import * as React from 'react'

import {
  toastAction,
  toastClose,
  toastDescription,
  toastRoot,
  toastTitle,
  toastViewport,
  type ToastVariant,
} from './Toast.variants'

import { cn } from '@/lib/utils'

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4"
  >
    <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
  </svg>
)

// ── Provider ──────────────────────────────────────────────────────────────────

const ToastProvider = RadixToast.Provider

// ── Viewport ──────────────────────────────────────────────────────────────────

export type ToastViewportProps = React.ComponentPropsWithoutRef<typeof RadixToast.Viewport>

function ToastViewport({ className, ...props }: ToastViewportProps) {
  return <RadixToast.Viewport className={cn(toastViewport(), className)} {...props} />
}

ToastViewport.displayName = 'ToastViewport'

// ── Toast ─────────────────────────────────────────────────────────────────────

export interface ToastProps extends React.ComponentPropsWithoutRef<typeof RadixToast.Root> {
  variant?: ToastVariant
}

function Toast({ variant, className, ...props }: ToastProps) {
  return <RadixToast.Root className={cn(toastRoot({ variant }), className)} {...props} />
}

Toast.displayName = 'Toast'

// ── Title ─────────────────────────────────────────────────────────────────────

export type ToastTitleProps = React.ComponentPropsWithoutRef<typeof RadixToast.Title>

function ToastTitle({ className, ...props }: ToastTitleProps) {
  return <RadixToast.Title className={cn(toastTitle(), className)} {...props} />
}

ToastTitle.displayName = 'ToastTitle'

// ── Description ───────────────────────────────────────────────────────────────

export type ToastDescriptionProps = React.ComponentPropsWithoutRef<typeof RadixToast.Description>

function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  return <RadixToast.Description className={cn(toastDescription(), className)} {...props} />
}

ToastDescription.displayName = 'ToastDescription'

// ── Action ────────────────────────────────────────────────────────────────────

export type ToastActionProps = React.ComponentPropsWithoutRef<typeof RadixToast.Action>

function ToastAction({ className, ...props }: ToastActionProps) {
  return <RadixToast.Action className={cn(toastAction(), className)} {...props} />
}

ToastAction.displayName = 'ToastAction'

// ── Close ─────────────────────────────────────────────────────────────────────

export type ToastCloseProps = React.ComponentPropsWithoutRef<typeof RadixToast.Close>

function ToastClose({ className, ...props }: ToastCloseProps) {
  return (
    <RadixToast.Close className={cn(toastClose(), className)} toast-close="" {...props}>
      <CloseIcon />
    </RadixToast.Close>
  )
}

ToastClose.displayName = 'ToastClose'

export {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
}
