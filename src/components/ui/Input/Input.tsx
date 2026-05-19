/**
 * Input — поле ввода текста с поддержкой иконок и material-лейбла.
 *
 * variant: default | muted | info | success | warning | danger (Default: default)
 * mode: default | inline (Default: default)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * Особые пропы:
 *   startIcon / endIcon — иконки слева/справа внутри поля; при наличии
 *                         автоматически добавляется обёртка-wrapper
 *   material            — режим floating label: placeholder всплывает
 *                         при фокусе (Default: false); требует `placeholder`
 *                         и `name` или `id` для связки лейбла с input
 *   disabled / readOnly — отключают focus-ring и меняют внешний вид поля
 *
 * @example
 *   <Input
 *     variant="default"
 *     size="md"
 *     placeholder="Email"
 *     startIcon={<EnvelopeIcon />}
 *   />
 */
import * as React from 'react'

import {
  input,
  inputIconInner,
  inputIconSlot,
  inputWrapper,
  materialLabel,
  type InputMode,
  type InputSize,
  type InputVariant,
} from './Input.variants'

import { cn } from '@/lib/utils'

export interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'size' | 'disabled' | 'readOnly'
> {
  variant?: InputVariant
  size?: InputSize
  mode?: InputMode
  disabled?: boolean
  readOnly?: boolean
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  material?: boolean
  ref?: React.Ref<HTMLInputElement>
}

function Input({
  variant = 'default',
  size = 'md',
  mode = 'default',
  disabled = false,
  readOnly = false,
  startIcon,
  endIcon,
  material = false,
  className,
  placeholder,
  id,
  name,
  ref,
  ...props
}: InputProps) {
  const hasStartIcon = startIcon !== undefined
  const hasEndIcon = endIcon !== undefined
  const needsWrapper = hasStartIcon || hasEndIcon || (material && placeholder !== undefined)

  const resolvedId = id ?? (material && name ? name : undefined)
  const resolvedPlaceholder = material ? ' ' : placeholder

  const inputEl = (
    <input
      ref={ref}
      id={resolvedId}
      name={name}
      className={cn(
        input({
          variant,
          size,
          mode,
          disabled,
          readonly: readOnly,
          material,
          hasStartIcon,
          hasEndIcon,
        }),
        className,
      )}
      disabled={disabled}
      readOnly={readOnly}
      placeholder={resolvedPlaceholder}
      aria-disabled={disabled ? 'true' : undefined}
      aria-readonly={readOnly ? 'true' : undefined}
      {...props}
    />
  )

  if (!needsWrapper) {
    return inputEl
  }

  return (
    <div className={inputWrapper()}>
      {hasStartIcon && (
        <span className={inputIconSlot({ position: 'left' })}>
          <span data-icon="true" className={inputIconInner()}>
            {startIcon}
          </span>
        </span>
      )}

      {inputEl}

      {material && placeholder !== undefined && (
        <label htmlFor={resolvedId ?? name} className={materialLabel({ size, hasStartIcon })}>
          {placeholder}
        </label>
      )}

      {hasEndIcon && (
        <span className={inputIconSlot({ position: 'right' })}>
          <span data-icon="true" className={inputIconInner()}>
            {endIcon}
          </span>
        </span>
      )}
    </div>
  )
}

Input.displayName = 'Input'

export { Input }
