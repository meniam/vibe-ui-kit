/**
 * Textarea — многострочное текстовое поле.
 *
 * variant: default | muted | info | success | warning | danger (Default: default)
 * size: xs | sm | md | lg | xl (Default: md)
 * resize: none | vertical | horizontal | both (Default: vertical)
 *
 * Поддерживает read-only стиль (read-only:bg-default-50) и disabled.
 * Переопределяет нативный size через Omit, поэтому size — это VariantProp, а не HTML-атрибут.
 *
 * @example
 *   <Textarea variant="default" size="md" resize="vertical" placeholder="Введите текст..." />
 */
import * as React from 'react'

import {
  textarea,
  type TextareaResize,
  type TextareaSize,
  type TextareaVariant,
} from './Textarea.variants'

import { cn } from '@/lib/utils'

export interface TextareaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'size'
> {
  variant?: TextareaVariant
  size?: TextareaSize
  resize?: TextareaResize
}

function Textarea({ variant, size, resize, className, ...props }: TextareaProps) {
  return <textarea className={cn(textarea({ variant, size, resize }), className)} {...props} />
}

Textarea.displayName = 'Textarea'

export { Textarea }
