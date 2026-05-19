/**
 * Typography — типографический компонент с семантическими вариантами.
 *
 * variant: h1 | h2 | h3 | h4 | h5 | h6 | p | lead | large | small | muted | code | blockquote (Default: p)
 *
 * Каждый variant по умолчанию рендерит соответствующий HTML-элемент (h1→<h1>, p→<p>, code→<code> и т.д.).
 * Проп as позволяет переопределить тег при сохранении стилей варианта.
 *
 * @example
 *   <Typography variant="h2">Заголовок раздела</Typography>
 *   <Typography variant="muted" as="span">Дополнительный текст</Typography>
 */
import * as React from 'react'

import { typography, type TypographyVariant } from './Typography.variants'

import { cn } from '@/lib/utils'

const defaultElements: Record<TypographyVariant, React.ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  p: 'p',
  lead: 'p',
  large: 'p',
  small: 'p',
  muted: 'p',
  code: 'code',
  blockquote: 'blockquote',
}

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant
  as?: React.ElementType
}

function Typography({ variant = 'p', as, className, children, ...props }: TypographyProps) {
  const Tag = as ?? defaultElements[variant]
  return (
    <Tag className={cn(typography({ variant }), className)} {...props}>
      {children}
    </Tag>
  )
}

Typography.displayName = 'Typography'

export { Typography }
