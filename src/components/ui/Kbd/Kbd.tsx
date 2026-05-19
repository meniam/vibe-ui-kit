/**
 * Kbd — визуальное обозначение клавиши клавиатуры или горячей клавиши.
 *
 * size: xs | sm | md | lg | xl (Default: sm)
 *
 * Рендерится как нативный элемент <kbd> с моноширинным шрифтом,
 * рамкой и имитацией рельефа клавиши.
 *
 * @example
 *   <Kbd size="sm">⌘K</Kbd>
 */
import * as React from 'react'

import { kbd, type KbdSize } from './Kbd.variants'

import { cn } from '@/lib/utils'

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  size?: KbdSize
}

function Kbd({ size, className, children, ...props }: KbdProps) {
  return (
    <kbd className={cn(kbd({ size }), className)} {...props}>
      {children}
    </kbd>
  )
}

Kbd.displayName = 'Kbd'

export { Kbd }
