/**
 * Item — строка-элемент для списков, меню и навигационных панелей.
 *
 * variant: default | primary | secondary | success | warning | danger | info | light | dark | muted
 *          (Default: default)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * Особые пропы:
 *   selected    — активное/выбранное состояние; окрашивает фон по variant (Default: false)
 *   disabled    — добавляет aria-disabled и визуальное затухание (Default: false)
 *   startIcon   — иконка слева (data-icon, масштабируется автоматически)
 *   endIcon     — иконка справа (выравнивается по ml-auto)
 *   label       — основной текст строки (truncate)
 *   description — вторичный текст под label (text-xs, truncate)
 *   children    — произвольный контент в центральной колонке
 *
 * @example
 *   <Item
 *     variant="primary"
 *     size="md"
 *     selected
 *     startIcon={<UserIcon />}
 *     label="Профиль"
 *     description="Настройки аккаунта"
 *   />
 */
import * as React from 'react'

import { item, type ItemSize, type ItemVariant } from './Item.variants'

import { cn } from '@/lib/utils'

export interface ItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  variant?: ItemVariant
  size?: ItemSize
  selected?: boolean
  disabled?: boolean
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  label?: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
}

function Item({
  variant,
  size,
  selected = false,
  disabled = false,
  startIcon,
  endIcon,
  label,
  description,
  className,
  children,
  ...props
}: ItemProps) {
  return (
    <div
      className={cn(item({ variant, size, selected }), className)}
      aria-disabled={disabled ? 'true' : undefined}
      aria-selected={selected ? 'true' : undefined}
      {...props}
    >
      {startIcon !== undefined && <span data-icon="true">{startIcon}</span>}
      {(label !== undefined || description !== undefined || children !== undefined) && (
        <div className="flex flex-1 flex-col min-w-0">
          {label !== undefined && <span className="truncate">{label}</span>}
          {description !== undefined && (
            <span className="text-xs text-default-400 truncate">{description}</span>
          )}
          {children}
        </div>
      )}
      {endIcon !== undefined && (
        <span data-icon="true" className="ml-auto">
          {endIcon}
        </span>
      )}
    </div>
  )
}

Item.displayName = 'Item'

export { Item }
