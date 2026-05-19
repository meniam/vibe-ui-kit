/**
 * Direction — обёртка для управления направлением текста (LTR / RTL).
 *
 * Устанавливает HTML-атрибут `dir` на корневом `<div>`, что задаёт направление
 * для всего вложенного содержимого. Полезно для локализации под RTL-языки.
 *
 * dir: ltr | rtl (Default: ltr)
 *
 * @example
 *   <Direction dir="rtl">
 *     <p>نص عربي</p>
 *   </Direction>
 */
import * as React from 'react'

import { directionRoot } from './Direction.variants'

import { cn } from '@/lib/utils'

export interface DirectionProps extends React.HTMLAttributes<HTMLDivElement> {
  dir?: 'ltr' | 'rtl'
}

function Direction({ dir = 'ltr', className, ...props }: DirectionProps) {
  return <div dir={dir} className={cn(directionRoot(), className)} {...props} />
}

Direction.displayName = 'Direction'

export { Direction }
