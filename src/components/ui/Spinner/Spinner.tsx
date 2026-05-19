/**
 * Spinner — анимированный индикатор загрузки (SVG).
 *
 * variant: default | primary | secondary | success | warning | danger | info | light | dark | muted
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * Рендерится как <svg> с aria-hidden="true". Цвет задаётся через currentColor.
 *
 * @example
 *   <Spinner variant="primary" size="md" />
 */
import * as React from 'react'

import { spinner, type SpinnerSize, type SpinnerVariant } from './Spinner.variants'

import { cn } from '@/lib/utils'

export interface SpinnerProps extends React.SVGAttributes<SVGSVGElement> {
  variant?: SpinnerVariant
  size?: SpinnerSize
}

function Spinner({ variant, size, className, ...props }: SpinnerProps) {
  return (
    <svg
      className={cn(spinner({ variant, size }), className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

Spinner.displayName = 'Spinner'

export { Spinner }
