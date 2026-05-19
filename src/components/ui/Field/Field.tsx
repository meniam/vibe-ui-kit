/**
 * Field — обёртка для полей формы: лейбл + контрол + вспомогательный текст.
 *
 * Принимает пропы:
 *   label      — текст лейбла (рендерится через компонент Label)
 *   htmlFor    — id связанного контрола
 *   required   — помечает лейбл как обязательный (Default: false)
 *   disabled   — визуально отключает лейбл (Default: false)
 *   error      — текст ошибки; если передан, helperText игнорируется
 *   helperText — подсказка под полем
 *   size       — размер лейбла (наследует значения LabelSize)
 *   children   — сам контрол (Input, Select и т.д.)
 *
 * При наличии `error` вспомогательный текст окрашивается в danger-600.
 *
 * @example
 *   <Field label="Email" htmlFor="email" required error="Введите корректный адрес">
 *     <Input id="email" variant="danger" />
 *   </Field>
 */
import * as React from 'react'

import { fieldHelper, fieldRoot } from './Field.variants'

import { Label, type LabelSize } from '@/components/ui/Label'
import { cn } from '@/lib/utils'

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode
  htmlFor?: string
  required?: boolean
  disabled?: boolean
  error?: React.ReactNode
  helperText?: React.ReactNode
  size?: LabelSize
}

function Field({
  label,
  htmlFor,
  required = false,
  disabled = false,
  error,
  helperText,
  size,
  className,
  children,
  ...props
}: FieldProps) {
  const footer = error ?? helperText

  return (
    <div className={cn(fieldRoot(), className)} {...props}>
      {label !== undefined && (
        <Label
          htmlFor={htmlFor}
          required={required}
          disabled={disabled}
          {...(size !== undefined && { size })}
        >
          {label}
        </Label>
      )}
      {children}
      {footer !== undefined && <p className={cn(fieldHelper({ error: !!error }))}>{footer}</p>}
    </div>
  )
}

Field.displayName = 'Field'

export { Field }
