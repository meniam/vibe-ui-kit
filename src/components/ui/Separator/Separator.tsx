/**
 * Separator — горизонтальный или вертикальный визуальный разделитель.
 *
 * orientation: horizontal | vertical (Default: horizontal)
 *
 * При decorative=true (Default) рендерится с role="none" — не читается скринридерами.
 * При decorative=false добавляется role="separator" и aria-orientation.
 * Горизонтальный вариант рендерится как <hr>, вертикальный — как <div>.
 *
 * @example
 *   <Separator orientation="horizontal" />
 */
import * as React from 'react'

import { separator } from './Separator.variants'

import { cn } from '@/lib/utils'

export interface SeparatorProps extends React.HTMLAttributes<HTMLElement> {
  orientation?: 'horizontal' | 'vertical'
  decorative?: boolean
}

function Separator({
  orientation = 'horizontal',
  decorative = true,
  className,
  ...props
}: SeparatorProps) {
  const classes = cn(separator({ orientation }), className)

  if (orientation === 'vertical') {
    return (
      <div
        role={decorative ? 'none' : 'separator'}
        aria-orientation={decorative ? undefined : orientation}
        className={classes}
        {...props}
      />
    )
  }

  return <hr role={decorative ? 'none' : 'separator'} className={classes} {...props} />
}

Separator.displayName = 'Separator'

export { Separator }
