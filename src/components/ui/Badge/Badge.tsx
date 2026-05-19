/**
 * Badge — компактная метка-бейдж для статусов, категорий и счётчиков.
 *
 * variant: default | primary | secondary | success | warning | danger | info | light | dark | muted
 *          (Default: default) — цветовая палитра
 * mode: solid | outline | ghost (Default: solid) — визуальный стиль
 * size: xs | sm | md | lg | xl (Default: sm) — размер
 *
 * Рендерится как <span>. Принимает все стандартные атрибуты HTMLSpanElement.
 *
 * @example
 *   <Badge variant="success" mode="outline" size="md">Активен</Badge>
 */
import * as React from 'react'

import { badge, type BadgeMode, type BadgeSize, type BadgeVariant } from './Badge.variants'

import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  mode?: BadgeMode
  size?: BadgeSize
}

function Badge({ variant, mode, size, className, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badge({ variant, mode, size }), className)} {...props}>
      {children}
    </span>
  )
}

Badge.displayName = 'Badge'

export { Badge }
