/**
 * Empty — заглушка для пустых состояний списков, таблиц и разделов.
 *
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * Принимает слоты через пропы:
 *   icon        — иконка (SVG масштабируется по size)
 *   title       — заголовок
 *   description — пояснительный текст
 *   action      — кнопка или другой интерактивный элемент
 *   children    — произвольный контент после action
 *
 * @example
 *   <Empty
 *     size="md"
 *     icon={<InboxIcon />}
 *     title="Нет данных"
 *     description="Добавьте первый элемент, чтобы он появился здесь."
 *     action={<Button size="sm">Добавить</Button>}
 *   />
 */
import * as React from 'react'

import {
  emptyDescription,
  emptyIcon,
  emptyRoot,
  emptyTitle,
  type EmptySize,
} from './Empty.variants'

import { cn } from '@/lib/utils'

export interface EmptyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  size?: EmptySize
  icon?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}

function Empty({
  size = 'md',
  icon,
  title,
  description,
  action,
  className,
  children,
  ...props
}: EmptyProps) {
  return (
    <div className={cn(emptyRoot({ size }), className)} {...props}>
      {icon !== undefined && <div className={cn(emptyIcon({ size }))}>{icon}</div>}
      {title !== undefined && <p className={cn(emptyTitle({ size }))}>{title}</p>}
      {description !== undefined && <p className={cn(emptyDescription({ size }))}>{description}</p>}
      {action !== undefined && <div className="mt-1">{action}</div>}
      {children}
    </div>
  )
}

Empty.displayName = 'Empty'

export { Empty }
