/**
 * NativeSelect — нативный `<select>` с кастомной стрелкой-иконкой.
 *
 * variant: default | muted | info | success | warning | danger (Default: default)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * wrapperClassName — дополнительные классы для внешнего обёртки `<div>`.
 * Сам `<select>` принимает все стандартные HTML-атрибуты кроме нативного size.
 *
 * @example
 *   <NativeSelect variant="success" size="sm" defaultValue="">
 *     <option value="" disabled>Выберите...</option>
 *     <option value="a">Вариант А</option>
 *     <option value="b">Вариант Б</option>
 *   </NativeSelect>
 */
import * as React from 'react'

import {
  nativeSelect,
  nativeSelectIcon,
  nativeSelectWrapper,
  type NativeSelectSize,
  type NativeSelectVariant,
} from './NativeSelect.variants'

import { cn } from '@/lib/utils'

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
      clipRule="evenodd"
    />
  </svg>
)

export interface NativeSelectProps extends Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  'size'
> {
  variant?: NativeSelectVariant
  size?: NativeSelectSize
  wrapperClassName?: string
}

function NativeSelect({
  variant,
  size,
  wrapperClassName,
  className,
  children,
  ...props
}: NativeSelectProps) {
  return (
    <div className={cn(nativeSelectWrapper(), wrapperClassName)}>
      <select className={cn(nativeSelect({ variant, size }), className)} {...props}>
        {children}
      </select>
      <ChevronDownIcon className={cn(nativeSelectIcon({ size }))} />
    </div>
  )
}

NativeSelect.displayName = 'NativeSelect'

export { NativeSelect }
