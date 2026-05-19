/**
 * Progress — горизонтальная полоса прогресса с поддержкой цветовых вариантов и размеров.
 *
 * variant: default | primary | success | warning | danger (Default: primary)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * value — текущее значение (Default: 0); max — максимальное значение (Default: 100).
 * Значение автоматически зажимается в диапазон [0, max].
 * Рендерится как `<div role="progressbar">` с aria-атрибутами.
 *
 * @example
 *   <Progress value={65} variant="success" size="sm" />
 */
import * as React from 'react'

import {
  progressIndicator,
  progressRoot,
  type ProgressSize,
  type ProgressVariant,
} from './Progress.variants'

import { cn } from '@/lib/utils'

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
  max?: number
  variant?: ProgressVariant
  size?: ProgressSize
}

function Progress({ value = 0, max = 100, variant, size, className, ...props }: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn(progressRoot({ size }), className)}
      {...props}
    >
      <div
        className={cn(progressIndicator({ variant }))}
        style={{ width: `${String(percentage)}%` }}
      />
    </div>
  )
}

Progress.displayName = 'Progress'

export { Progress }
