/**
 * Label — подпись для поля формы с поддержкой размера, обязательности и состояния disabled.
 *
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * required: добавляет суффикс «*» красного цвета после текста.
 * disabled: переводит текст в приглушённый цвет и выставляет cursor-not-allowed.
 *
 * @example
 *   <Label htmlFor="email" size="sm" required>
 *     Email
 *   </Label>
 */
import * as React from 'react'

import { label, type LabelSize } from './Label.variants'

import { cn } from '@/lib/utils'

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  size?: LabelSize
  required?: boolean
  disabled?: boolean
}

function Label({
  size,
  required = false,
  disabled = false,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      className={cn(label({ size, required, disabled }), className)}
      aria-disabled={disabled ? 'true' : undefined}
      {...props}
    >
      {children}
    </label>
  )
}

Label.displayName = 'Label'

export { Label }
