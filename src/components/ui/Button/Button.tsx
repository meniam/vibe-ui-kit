/**
 * Button — polymorphic кнопка/ссылка с variant×mode системой.
 *
 * Рендер:
 *   href → <a>   |   без href → <button type="button">
 *
 * variant (цвет):
 *   default | primary | secondary | success | warning | danger | info | light | dark | muted
 *   Default: primary
 *
 * mode (стиль):
 *   solid   — залитый фон
 *   outline — рамка без фона
 *   ghost   — без рамки/фона, цвет при hover
 *   link    — текст + underline при hover
 *   close   — серая иконка-крест, round
 *   utility — квадратная кнопка-иконка (children = иконка, без текста)
 *   Default: solid
 *
 * size: xs | sm | md | lg | xl   (Default: md)
 *
 * Особые пропы:
 *   loading      — показывает Spinner, блокирует клик, cursor-wait
 *   hoverVariant — переопределяет цвет только на hover (работает с solid/outline)
 *   startIcon / endIcon — ReactNode, авто-размер через [data-icon]
 *   tooltip / tooltipArrow — data-tooltip-* атрибуты для внешнего tooltip-провайдера
 *
 * utility mode:
 *   children трактуется как иконка — оборачивается в <span data-icon="true">
 *   размер иконки масштабируется по size (xs=12px … xl=20px)
 *
 * @example
 *   <Button variant="danger" mode="outline" size="sm" startIcon={<Trash />}>Удалить</Button>
 *   <Button mode="utility" size="md"><Settings /></Button>
 *   <Button href="/dashboard" variant="primary">Перейти</Button>
 */
import * as React from 'react'

import { button, type ButtonMode, type ButtonSize, type ButtonVariant } from './Button.variants'

import { Spinner } from '@/components/ui/Spinner'
import { cn } from '@/lib/utils'

interface ButtonBaseProps {
  variant?: ButtonVariant
  mode?: ButtonMode
  size?: ButtonSize
  hoverVariant?: ButtonVariant
  loading?: boolean
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  tooltip?: string
  tooltipArrow?: boolean
}

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
    href?: undefined
    children?: React.ReactNode
  }

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
    href: string
    children?: React.ReactNode
  }

export type ButtonProps = ButtonAsButton | ButtonAsLink

function ButtonContent({
  loading,
  startIcon,
  endIcon,
  children,
  mode,
}: {
  loading: boolean
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  children?: React.ReactNode
  mode: ButtonMode
}) {
  const isUtility = mode === 'utility'
  const hasText = !isUtility && children !== undefined

  return (
    <>
      {loading ? (
        <Spinner className="-ml-1 mr-2" data-icon="true" />
      ) : startIcon !== undefined ? (
        <span data-icon="true" className={hasText ? 'mr-2' : ''}>
          {startIcon}
        </span>
      ) : isUtility ? (
        <span data-icon="true">{children}</span>
      ) : null}

      {!isUtility && children}

      {endIcon !== undefined && !loading ? (
        <span data-icon="true" className={hasText ? 'ml-2' : ''}>
          {endIcon}
        </span>
      ) : null}
    </>
  )
}

function Button({
  variant,
  mode = 'solid',
  size,
  loading = false,
  hoverVariant,
  startIcon,
  endIcon,
  tooltip,
  tooltipArrow = false,
  className,
  children,
  href,
  ...rest
}: ButtonProps) {
  const isDisabled = loading || ('disabled' in rest && rest.disabled === true)

  const tooltipAttrs =
    tooltip !== undefined && tooltip !== ''
      ? {
          'data-tooltip-text-value': tooltip,
          'data-tooltip-position-value': 'top',
          'data-tooltip-view-value': 'default',
          'data-tooltip-show-arrow-value': tooltipArrow ? 'true' : 'false',
        }
      : {}

  const resolvedClass = cn(button({ variant, mode, size, loading, hoverVariant }), className)

  const content = (
    <ButtonContent loading={loading} startIcon={startIcon} endIcon={endIcon} mode={mode}>
      {children}
    </ButtonContent>
  )

  if (href !== undefined) {
    const { ...linkRest } = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a
        href={href}
        className={resolvedClass}
        aria-disabled={isDisabled ? 'true' : undefined}
        {...tooltipAttrs}
        {...linkRest}
      >
        {content}
      </a>
    )
  }

  const { disabled: _disabled, ...btnRest } = rest as React.ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button
      type="button"
      className={resolvedClass}
      disabled={isDisabled}
      {...tooltipAttrs}
      {...btnRest}
    >
      {content}
    </button>
  )
}

Button.displayName = 'Button'

export { Button }
