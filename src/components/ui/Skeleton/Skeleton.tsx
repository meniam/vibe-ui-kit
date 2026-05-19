/**
 * Skeleton — анимированный placeholder для загружаемого контента.
 *
 * Рендерится как <div> с aria-hidden="true". Размер задаётся через className.
 * Нет вариантов — стиль фиксирован (пульсирующий серый прямоугольник).
 *
 * @example
 *   <Skeleton className="h-4 w-48" />
 */
import * as React from 'react'

import { skeleton } from './Skeleton.variants'

import { cn } from '@/lib/utils'

export type SkeletonProps = React.HTMLAttributes<HTMLDivElement>

function Skeleton({ className, ...props }: SkeletonProps) {
  return <div className={cn(skeleton(), className)} aria-hidden="true" {...props} />
}

Skeleton.displayName = 'Skeleton'

export { Skeleton }
