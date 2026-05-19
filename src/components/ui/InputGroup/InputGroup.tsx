/**
 * InputGroup — составное поле ввода с аддонами, кнопками и текстовыми префиксами.
 *
 * variant (InputGroup): default | muted | info | success | warning | danger (Default: default)
 * size (InputGroupInput / InputGroupTextarea): xs | sm | md | lg | xl (Default: md)
 * align (InputGroupAddon): inline-start | inline-end | block-start | block-end (Default: inline-start)
 *
 * Составной API:
 *   InputGroup         — обёртка-контейнер с общей рамкой и focus-within кольцом
 *   InputGroupAddon    — аддон (иконка, текст, кнопка); клик вне кнопки фокусирует input
 *   InputGroupButton   — кнопка внутри аддона (ghost/xs по умолчанию)
 *   InputGroupText     — текстовый/иконочный элемент внутри аддона
 *   InputGroupInput    — нативный <input> без собственной рамки
 *   InputGroupTextarea — нативный <textarea> без собственной рамки
 *
 * @example
 *   <InputGroup variant="default">
 *     <InputGroupAddon>
 *       <InputGroupText><MagnifyingGlassIcon /></InputGroupText>
 *     </InputGroupAddon>
 *     <InputGroupInput size="md" placeholder="Поиск..." />
 *     <InputGroupAddon align="inline-end">
 *       <InputGroupButton>Go</InputGroupButton>
 *     </InputGroupAddon>
 *   </InputGroup>
 */
import * as React from 'react'

import { Button, type ButtonProps } from '../Button'

import {
  inputGroup,
  inputGroupAddon,
  inputGroupInput,
  inputGroupTextarea,
  type InputGroupAddonAlign,
  type InputGroupInputSize,
  type InputGroupVariant,
} from './InputGroup.variants'

import { cn } from '@/lib/utils'

// ── InputGroup ────────────────────────────────────────────────────────────────

export interface InputGroupProps extends React.ComponentProps<'div'> {
  variant?: InputGroupVariant
}

function InputGroup({ className, variant = 'default', ...props }: InputGroupProps) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(inputGroup({ variant }), className)}
      {...props}
    />
  )
}
InputGroup.displayName = 'InputGroup'

// ── InputGroupAddon ───────────────────────────────────────────────────────────

export interface InputGroupAddonProps extends React.ComponentProps<'div'> {
  align?: InputGroupAddonAlign
}

function InputGroupAddon({ className, align = 'inline-start', ...props }: InputGroupAddonProps) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddon({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) return
        e.currentTarget.parentElement
          ?.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea')
          ?.focus()
      }}
      {...props}
    />
  )
}
InputGroupAddon.displayName = 'InputGroupAddon'

// ── InputGroupButton ──────────────────────────────────────────────────────────

export type InputGroupButtonProps = ButtonProps

function InputGroupButton({
  className,
  mode = 'ghost',
  variant = 'default',
  size = 'xs',
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      mode={mode}
      variant={variant}
      size={size}
      className={cn('shadow-none rounded-sm shrink-0', className)}
      {...props}
    />
  )
}
InputGroupButton.displayName = 'InputGroupButton'

// ── InputGroupText ────────────────────────────────────────────────────────────

export type InputGroupTextProps = React.ComponentProps<'span'>

function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return (
    <span
      className={cn(
        'flex items-center text-sm text-default-500 [&_svg]:pointer-events-none',
        className,
      )}
      {...props}
    />
  )
}
InputGroupText.displayName = 'InputGroupText'

// ── InputGroupInput ───────────────────────────────────────────────────────────

export interface InputGroupInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'size'
> {
  size?: InputGroupInputSize
  ref?: React.Ref<HTMLInputElement>
}

function InputGroupInput({ className, size = 'md', ref, ...props }: InputGroupInputProps) {
  return (
    <input
      data-slot="input-group-control"
      ref={ref}
      className={cn(inputGroupInput({ size }), className)}
      {...props}
    />
  )
}
InputGroupInput.displayName = 'InputGroupInput'

// ── InputGroupTextarea ────────────────────────────────────────────────────────

export interface InputGroupTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  size?: InputGroupInputSize
  ref?: React.Ref<HTMLTextAreaElement>
}

function InputGroupTextarea({ className, size = 'md', ref, ...props }: InputGroupTextareaProps) {
  return (
    <textarea
      data-slot="input-group-control"
      ref={ref}
      className={cn(inputGroupTextarea({ size }), className)}
      {...props}
    />
  )
}
InputGroupTextarea.displayName = 'InputGroupTextarea'

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
