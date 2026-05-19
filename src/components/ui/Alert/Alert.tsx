/**
 * Alert — составной компонент для информационных/статусных сообщений.
 *
 * Состав:
 *   <AlertRoot>        — контейнер (role="alert"), принимает variant
 *   <AlertTitle>       — заголовок (<h5>), жирный, sm
 *   <AlertDescription> — тело сообщения (<div>), sm; <p> внутри получает leading-relaxed
 *
 * variant (цвет фона + рамка + текст):
 *   default | info | success | warning | danger
 *   Default: default
 *
 * SVG-иконка:
 *   Если первый child AlertRoot — SVG-элемент, он позиционируется абсолютно (top-4 left-4, 16×16).
 *   Следующий sibling сдвигается вправо (pl-7) автоматически.
 *
 * @example
 *   <AlertRoot variant="danger">
 *     <AlertCircleIcon />
 *     <AlertTitle>Ошибка</AlertTitle>
 *     <AlertDescription>Не удалось сохранить данные.</AlertDescription>
 *   </AlertRoot>
 */
import * as React from 'react'

import { alertDescription, alertRoot, alertTitle, type AlertVariant } from './Alert.variants'

import { cn } from '@/lib/utils'

export interface AlertRootProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant
}

function AlertRoot({ variant, className, ...props }: AlertRootProps) {
  return <div role="alert" className={cn(alertRoot({ variant }), className)} {...props} />
}

AlertRoot.displayName = 'AlertRoot'

export type AlertTitleProps = React.HTMLAttributes<HTMLHeadingElement>

function AlertTitle({ className, ...props }: AlertTitleProps) {
  return <h5 className={cn(alertTitle(), className)} {...props} />
}

AlertTitle.displayName = 'AlertTitle'

export type AlertDescriptionProps = React.HTMLAttributes<HTMLDivElement>

function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return <div className={cn(alertDescription(), className)} {...props} />
}

AlertDescription.displayName = 'AlertDescription'

export { AlertRoot, AlertTitle, AlertDescription }
