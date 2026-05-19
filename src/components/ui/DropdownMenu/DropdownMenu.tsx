/**
 * DropdownMenu — контекстное меню на основе Radix UI DropdownMenu.
 *
 * Составной API:
 *   DropdownMenu          — корневой контейнер
 *   DropdownMenuTrigger   — элемент-триггер
 *   DropdownMenuPortal    — портал для рендера
 *   DropdownMenuContent   — панель меню (Default: align="start", sideOffset=4)
 *   DropdownMenuGroup     — группировка пунктов
 *   DropdownMenuItem      — пункт меню; variant: default | destructive (Default: default)
 *   DropdownMenuCheckboxItem — пункт с чекбоксом
 *   DropdownMenuRadioGroup   — группа radio-пунктов
 *   DropdownMenuRadioItem    — radio-пункт
 *   DropdownMenuLabel        — нередактируемый заголовок группы
 *   DropdownMenuSeparator    — горизонтальный разделитель
 *   DropdownMenuShortcut     — текст горячей клавиши (выравнивается вправо)
 *   DropdownMenuSub          — вложенное подменю
 *   DropdownMenuSubTrigger   — триггер подменю
 *   DropdownMenuSubContent   — панель подменю
 *
 * Пропы `inset` у Item/CheckboxItem/RadioItem/Label/SubTrigger добавляют
 * отступ слева для выравнивания с пунктами, имеющими иконку.
 *
 * @example
 *   <DropdownMenu>
 *     <DropdownMenuTrigger>Меню</DropdownMenuTrigger>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem>Профиль</DropdownMenuItem>
 *       <DropdownMenuSeparator />
 *       <DropdownMenuItem variant="destructive">Удалить</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenu>
 */
import { CheckIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import * as React from 'react'

import {
  dropdownMenuCheckboxItem,
  dropdownMenuContent,
  dropdownMenuItemIndicator,
  dropdownMenuLabel,
  dropdownMenuRadioItem,
  dropdownMenuSeparator,
  dropdownMenuShortcut,
  dropdownMenuSubContent,
  dropdownMenuSubTrigger,
  dropdownMenuItem,
} from './DropdownMenu.variants'

import { cn } from '@/lib/utils'

// ── Root / Portal / Trigger / Group / RadioGroup ──────────────────────────────

const DropdownMenu = DropdownMenuPrimitive.Root
const DropdownMenuPortal = DropdownMenuPrimitive.Portal
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger
const DropdownMenuGroup = DropdownMenuPrimitive.Group
const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup

// ── Content ───────────────────────────────────────────────────────────────────

export type DropdownMenuContentProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Content
>

function DropdownMenuContent({
  className,
  align = 'start',
  sideOffset = 4,
  ...props
}: DropdownMenuContentProps) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        align={align}
        className={cn(dropdownMenuContent(), className)}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}
DropdownMenuContent.displayName = 'DropdownMenuContent'

// ── Item ──────────────────────────────────────────────────────────────────────

export interface DropdownMenuItemProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Item
> {
  inset?: boolean
  variant?: 'default' | 'destructive'
}

function DropdownMenuItem({
  className,
  inset,
  variant = 'default',
  ...props
}: DropdownMenuItemProps) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(dropdownMenuItem(), className)}
      {...props}
    />
  )
}
DropdownMenuItem.displayName = 'DropdownMenuItem'

// ── CheckboxItem ──────────────────────────────────────────────────────────────

export interface DropdownMenuCheckboxItemProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.CheckboxItem
> {
  inset?: boolean
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: DropdownMenuCheckboxItemProps) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(dropdownMenuCheckboxItem(), className)}
      {...(checked !== undefined && { checked })}
      {...props}
    >
      <span
        className={dropdownMenuItemIndicator()}
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-3.5" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}
DropdownMenuCheckboxItem.displayName = 'DropdownMenuCheckboxItem'

// ── RadioItem ─────────────────────────────────────────────────────────────────

export interface DropdownMenuRadioItemProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.RadioItem
> {
  inset?: boolean
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: DropdownMenuRadioItemProps) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(dropdownMenuRadioItem(), className)}
      {...props}
    >
      <span className={dropdownMenuItemIndicator()} data-slot="dropdown-menu-radio-item-indicator">
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-3.5" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}
DropdownMenuRadioItem.displayName = 'DropdownMenuRadioItem'

// ── Label ─────────────────────────────────────────────────────────────────────

export interface DropdownMenuLabelProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Label
> {
  inset?: boolean
}

function DropdownMenuLabel({ className, inset, ...props }: DropdownMenuLabelProps) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(dropdownMenuLabel(), className)}
      {...props}
    />
  )
}
DropdownMenuLabel.displayName = 'DropdownMenuLabel'

// ── Separator ─────────────────────────────────────────────────────────────────

export type DropdownMenuSeparatorProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Separator
>

function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(dropdownMenuSeparator(), className)}
      {...props}
    />
  )
}
DropdownMenuSeparator.displayName = 'DropdownMenuSeparator'

// ── Shortcut ──────────────────────────────────────────────────────────────────

export type DropdownMenuShortcutProps = React.ComponentPropsWithoutRef<'span'>

function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(dropdownMenuShortcut(), className)}
      {...props}
    />
  )
}
DropdownMenuShortcut.displayName = 'DropdownMenuShortcut'

// ── Sub ───────────────────────────────────────────────────────────────────────

const DropdownMenuSub = DropdownMenuPrimitive.Sub

// ── SubTrigger ────────────────────────────────────────────────────────────────

export interface DropdownMenuSubTriggerProps extends React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.SubTrigger
> {
  inset?: boolean
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: DropdownMenuSubTriggerProps) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(dropdownMenuSubTrigger(), className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-4" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}
DropdownMenuSubTrigger.displayName = 'DropdownMenuSubTrigger'

// ── SubContent ────────────────────────────────────────────────────────────────

export type DropdownMenuSubContentProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.SubContent
>

function DropdownMenuSubContent({ className, ...props }: DropdownMenuSubContentProps) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(dropdownMenuSubContent(), className)}
      {...props}
    />
  )
}
DropdownMenuSubContent.displayName = 'DropdownMenuSubContent'

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
