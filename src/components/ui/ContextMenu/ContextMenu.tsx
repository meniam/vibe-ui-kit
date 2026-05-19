/**
 * ContextMenu — контекстное меню на базе Radix UI ContextMenu (вызывается правой кнопкой мыши).
 *
 * Составной API:
 *   ContextMenuRoot          — корневой контейнер.
 *   ContextMenuTrigger       — область, на которой срабатывает контекстное меню.
 *   ContextMenuContent       — панель меню (рендерится через Portal).
 *   ContextMenuItem          — пункт меню; variant: default | destructive (Default: default).
 *                              Поддерживает `inset` для отступа под иконку.
 *   ContextMenuCheckboxItem  — пункт-флажок с индикатором галочки.
 *   ContextMenuRadioGroup    — группа radio-пунктов.
 *   ContextMenuRadioItem     — radio-пункт с индикатором точки.
 *   ContextMenuSub           — подменю (Root).
 *   ContextMenuSubTrigger    — триггер подменю; поддерживает `inset`.
 *   ContextMenuSubContent    — панель подменю (рендерится через Portal).
 *   ContextMenuLabel         — нередактируемый заголовок группы; поддерживает `inset`.
 *   ContextMenuSeparator     — горизонтальный разделитель.
 *   ContextMenuShortcut      — метка шортката (выравнивается вправо).
 *
 * @example
 *   <ContextMenuRoot>
 *     <ContextMenuTrigger>Правая кнопка здесь</ContextMenuTrigger>
 *     <ContextMenuContent>
 *       <ContextMenuItem>Копировать</ContextMenuItem>
 *       <ContextMenuItem variant="destructive">Удалить</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuRoot>
 */
import * as RadixContextMenu from '@radix-ui/react-context-menu'
import * as React from 'react'

import {
  contextMenuCheckboxItem,
  contextMenuContent,
  contextMenuItem,
  contextMenuItemIndicator,
  contextMenuLabel,
  contextMenuRadioItem,
  contextMenuSeparator,
  contextMenuShortcut,
  contextMenuSubContent,
  contextMenuSubTrigger,
} from './ContextMenu.variants'

import { cn } from '@/lib/utils'

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-3.5 w-3.5"
  >
    <path
      fillRule="evenodd"
      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
      clipRule="evenodd"
    />
  </svg>
)

const DotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" fill="currentColor" className="h-2 w-2">
    <circle cx="4" cy="4" r="3" />
  </svg>
)

const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-3.5 w-3.5"
  >
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clipRule="evenodd"
    />
  </svg>
)

const ContextMenuRoot = RadixContextMenu.Root
ContextMenuRoot.displayName = 'ContextMenuRoot'
const ContextMenuTrigger = RadixContextMenu.Trigger
ContextMenuTrigger.displayName = 'ContextMenuTrigger'
const ContextMenuGroup = RadixContextMenu.Group
ContextMenuGroup.displayName = 'ContextMenuGroup'
const ContextMenuPortal = RadixContextMenu.Portal
const ContextMenuSub = RadixContextMenu.Sub
ContextMenuSub.displayName = 'ContextMenuSub'
const ContextMenuRadioGroup = RadixContextMenu.RadioGroup
ContextMenuRadioGroup.displayName = 'ContextMenuRadioGroup'

export type ContextMenuContentProps = React.ComponentPropsWithoutRef<
  typeof RadixContextMenu.Content
>

function ContextMenuContent({ className, ...props }: ContextMenuContentProps) {
  return (
    <RadixContextMenu.Portal>
      <RadixContextMenu.Content className={cn(contextMenuContent(), className)} {...props} />
    </RadixContextMenu.Portal>
  )
}

ContextMenuContent.displayName = 'ContextMenuContent'

export interface ContextMenuItemProps extends React.ComponentPropsWithoutRef<
  typeof RadixContextMenu.Item
> {
  inset?: boolean
  variant?: 'default' | 'destructive'
}

function ContextMenuItem({
  className,
  inset = false,
  variant = 'default',
  ...props
}: ContextMenuItemProps) {
  return (
    <RadixContextMenu.Item
      className={cn(contextMenuItem({ inset, variant }), className)}
      {...props}
    />
  )
}

ContextMenuItem.displayName = 'ContextMenuItem'

export type ContextMenuCheckboxItemProps = React.ComponentPropsWithoutRef<
  typeof RadixContextMenu.CheckboxItem
>

function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: ContextMenuCheckboxItemProps) {
  return (
    <RadixContextMenu.CheckboxItem
      className={cn(contextMenuCheckboxItem(), className)}
      {...(checked !== undefined && { checked })}
      {...props}
    >
      <span className={cn(contextMenuItemIndicator())}>
        <RadixContextMenu.ItemIndicator>
          <CheckIcon />
        </RadixContextMenu.ItemIndicator>
      </span>
      {children}
    </RadixContextMenu.CheckboxItem>
  )
}

ContextMenuCheckboxItem.displayName = 'ContextMenuCheckboxItem'

export type ContextMenuRadioItemProps = React.ComponentPropsWithoutRef<
  typeof RadixContextMenu.RadioItem
>

function ContextMenuRadioItem({ className, children, ...props }: ContextMenuRadioItemProps) {
  return (
    <RadixContextMenu.RadioItem className={cn(contextMenuRadioItem(), className)} {...props}>
      <span className={cn(contextMenuItemIndicator())}>
        <RadixContextMenu.ItemIndicator>
          <DotIcon />
        </RadixContextMenu.ItemIndicator>
      </span>
      {children}
    </RadixContextMenu.RadioItem>
  )
}

ContextMenuRadioItem.displayName = 'ContextMenuRadioItem'

export interface ContextMenuLabelProps extends React.ComponentPropsWithoutRef<
  typeof RadixContextMenu.Label
> {
  inset?: boolean
}

function ContextMenuLabel({ className, inset = false, ...props }: ContextMenuLabelProps) {
  return (
    <RadixContextMenu.Label className={cn(contextMenuLabel({ inset }), className)} {...props} />
  )
}

ContextMenuLabel.displayName = 'ContextMenuLabel'

export type ContextMenuSeparatorProps = React.ComponentPropsWithoutRef<
  typeof RadixContextMenu.Separator
>

function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps) {
  return <RadixContextMenu.Separator className={cn(contextMenuSeparator(), className)} {...props} />
}

ContextMenuSeparator.displayName = 'ContextMenuSeparator'

export type ContextMenuShortcutProps = React.HTMLAttributes<HTMLSpanElement>

function ContextMenuShortcut({ className, ...props }: ContextMenuShortcutProps) {
  return <span className={cn(contextMenuShortcut(), className)} {...props} />
}

ContextMenuShortcut.displayName = 'ContextMenuShortcut'

export interface ContextMenuSubTriggerProps extends React.ComponentPropsWithoutRef<
  typeof RadixContextMenu.SubTrigger
> {
  inset?: boolean
}

function ContextMenuSubTrigger({
  className,
  inset = false,
  children,
  ...props
}: ContextMenuSubTriggerProps) {
  return (
    <RadixContextMenu.SubTrigger
      className={cn(contextMenuSubTrigger({ inset }), className)}
      {...props}
    >
      {children}
      <ChevronRightIcon />
    </RadixContextMenu.SubTrigger>
  )
}

ContextMenuSubTrigger.displayName = 'ContextMenuSubTrigger'

export type ContextMenuSubContentProps = React.ComponentPropsWithoutRef<
  typeof RadixContextMenu.SubContent
>

function ContextMenuSubContent({ className, ...props }: ContextMenuSubContentProps) {
  return (
    <RadixContextMenu.Portal>
      <RadixContextMenu.SubContent className={cn(contextMenuSubContent(), className)} {...props} />
    </RadixContextMenu.Portal>
  )
}

ContextMenuSubContent.displayName = 'ContextMenuSubContent'

export {
  ContextMenuRoot,
  ContextMenuTrigger,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuRadioGroup,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
}
