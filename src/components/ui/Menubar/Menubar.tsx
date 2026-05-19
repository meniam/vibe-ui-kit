/**
 * Menubar — a horizontal menu bar in desktop application style (based on Radix UI Menubar).
 *
 * Compound API:
 *   MenubarRoot — root container for the menu bar.
 *   MenubarMenu — groups Trigger + Content for a single menu.
 *   MenubarTrigger — button title for the menu item.
 *   MenubarContent — dropdown content; renders via Portal.
 *   MenubarItem — standard menu item; variant: default | destructive (Default: default).
 *   MenubarCheckboxItem — menu item with checkbox.
 *   MenubarRadioGroup + MenubarRadioItem — radio button group.
 *   MenubarLabel — non-editable group header; supports inset.
 *   MenubarSeparator — horizontal divider.
 *   MenubarShortcut — keyboard shortcut badge (aligned right).
 *   MenubarSub + MenubarSubTrigger + MenubarSubContent — nested submenu.
 *
 * MenubarItem, MenubarLabel, MenubarSubTrigger accept inset?: boolean — adds left
 * padding to align with items that have an icon/indicator.
 *
 * @example
 *   <MenubarRoot>
 *     <MenubarMenu>
 *       <MenubarTrigger>File</MenubarTrigger>
 *       <MenubarContent>
 *         <MenubarItem>Open</MenubarItem>
 *         <MenubarSeparator />
 *         <MenubarItem variant="destructive">Delete</MenubarItem>
 *       </MenubarContent>
 *     </MenubarMenu>
 *   </MenubarRoot>
 */
import * as RadixMenubar from '@radix-ui/react-menubar'
import * as React from 'react'

import { CheckIcon, DotIcon, ChevronRightIcon } from './Menubar.icons'
import {
  menubarCheckboxItem,
  menubarContent,
  menubarItem,
  menubarItemIndicator,
  menubarLabel,
  menubarRadioItem,
  menubarRoot,
  menubarSeparator,
  menubarShortcut,
  menubarSubContent,
  menubarSubTrigger,
  menubarTrigger,
  type MenubarItemVariant,
} from './Menubar.variants'

import { cn } from '@/lib/utils'

// ── Root ──────────────────────────────────────────────────────────────────────

export type MenubarRootProps = React.ComponentPropsWithoutRef<typeof RadixMenubar.Root>

function MenubarRoot({ className, ...props }: MenubarRootProps) {
  return <RadixMenubar.Root className={cn(menubarRoot(), className)} {...props} />
}

MenubarRoot.displayName = 'MenubarRoot'

// ── Primitives (re-export) ────────────────────────────────────────────────────

const MenubarMenu = RadixMenubar.Menu
const MenubarPortal = RadixMenubar.Portal
const MenubarSub = RadixMenubar.Sub
const MenubarRadioGroup = RadixMenubar.RadioGroup

// ── Trigger ───────────────────────────────────────────────────────────────────

export type MenubarTriggerProps = React.ComponentPropsWithoutRef<typeof RadixMenubar.Trigger>

function MenubarTrigger({ className, ...props }: MenubarTriggerProps) {
  return <RadixMenubar.Trigger className={cn(menubarTrigger(), className)} {...props} />
}

MenubarTrigger.displayName = 'MenubarTrigger'

// ── Content ───────────────────────────────────────────────────────────────────

export type MenubarContentProps = React.ComponentPropsWithoutRef<typeof RadixMenubar.Content>

function MenubarContent({
  className,
  align = 'start',
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: MenubarContentProps) {
  return (
    <RadixMenubar.Portal>
      <RadixMenubar.Content
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn(menubarContent(), className)}
        {...props}
      />
    </RadixMenubar.Portal>
  )
}

MenubarContent.displayName = 'MenubarContent'

// ── Item ─────────────────────────────────────────────────────────────────────

export interface MenubarItemProps extends React.ComponentPropsWithoutRef<typeof RadixMenubar.Item> {
  inset?: boolean
  variant?: MenubarItemVariant
}

function MenubarItem({
  className,
  inset = false,
  variant = 'default',
  ...props
}: MenubarItemProps) {
  return <RadixMenubar.Item className={cn(menubarItem({ inset, variant }), className)} {...props} />
}

MenubarItem.displayName = 'MenubarItem'

// ── CheckboxItem ─────────────────────────────────────────────────────────────

export type MenubarCheckboxItemProps = React.ComponentPropsWithoutRef<
  typeof RadixMenubar.CheckboxItem
>

function MenubarCheckboxItem({ className, children, checked, ...props }: MenubarCheckboxItemProps) {
  return (
    <RadixMenubar.CheckboxItem
      className={cn(menubarCheckboxItem(), className)}
      {...(checked !== undefined && { checked })}
      {...props}
    >
      <span className={cn(menubarItemIndicator())}>
        <RadixMenubar.ItemIndicator>
          <CheckIcon />
        </RadixMenubar.ItemIndicator>
      </span>
      {children}
    </RadixMenubar.CheckboxItem>
  )
}

MenubarCheckboxItem.displayName = 'MenubarCheckboxItem'

// ── RadioItem ─────────────────────────────────────────────────────────────────

export type MenubarRadioItemProps = React.ComponentPropsWithoutRef<typeof RadixMenubar.RadioItem>

function MenubarRadioItem({ className, children, ...props }: MenubarRadioItemProps) {
  return (
    <RadixMenubar.RadioItem className={cn(menubarRadioItem(), className)} {...props}>
      <span className={cn(menubarItemIndicator())}>
        <RadixMenubar.ItemIndicator>
          <DotIcon />
        </RadixMenubar.ItemIndicator>
      </span>
      {children}
    </RadixMenubar.RadioItem>
  )
}

MenubarRadioItem.displayName = 'MenubarRadioItem'

// ── Label ────────────────────────────────────────────────────────────────────

export interface MenubarLabelProps extends React.ComponentPropsWithoutRef<
  typeof RadixMenubar.Label
> {
  inset?: boolean
}

function MenubarLabel({ className, inset = false, ...props }: MenubarLabelProps) {
  return <RadixMenubar.Label className={cn(menubarLabel({ inset }), className)} {...props} />
}

MenubarLabel.displayName = 'MenubarLabel'

// ── Separator ─────────────────────────────────────────────────────────────────

export type MenubarSeparatorProps = React.ComponentPropsWithoutRef<typeof RadixMenubar.Separator>

function MenubarSeparator({ className, ...props }: MenubarSeparatorProps) {
  return <RadixMenubar.Separator className={cn(menubarSeparator(), className)} {...props} />
}

MenubarSeparator.displayName = 'MenubarSeparator'

// ── Shortcut ─────────────────────────────────────────────────────────────────

export type MenubarShortcutProps = React.HTMLAttributes<HTMLSpanElement>

function MenubarShortcut({ className, ...props }: MenubarShortcutProps) {
  return <span className={cn(menubarShortcut(), className)} {...props} />
}

MenubarShortcut.displayName = 'MenubarShortcut'

// ── SubTrigger ─────────────────────────────────────────────────────────────────

export interface MenubarSubTriggerProps extends React.ComponentPropsWithoutRef<
  typeof RadixMenubar.SubTrigger
> {
  inset?: boolean
}

function MenubarSubTrigger({
  className,
  inset = false,
  children,
  ...props
}: MenubarSubTriggerProps) {
  return (
    <RadixMenubar.SubTrigger className={cn(menubarSubTrigger({ inset }), className)} {...props}>
      {children}
      <ChevronRightIcon />
    </RadixMenubar.SubTrigger>
  )
}

MenubarSubTrigger.displayName = 'MenubarSubTrigger'

// ── SubContent ────────────────────────────────────────────────────────────────

export type MenubarSubContentProps = React.ComponentPropsWithoutRef<typeof RadixMenubar.SubContent>

function MenubarSubContent({ className, ...props }: MenubarSubContentProps) {
  return (
    <RadixMenubar.Portal>
      <RadixMenubar.SubContent className={cn(menubarSubContent(), className)} {...props} />
    </RadixMenubar.Portal>
  )
}

MenubarSubContent.displayName = 'MenubarSubContent'

export {
  MenubarRoot,
  MenubarMenu,
  MenubarPortal,
  MenubarSub,
  MenubarRadioGroup,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarCheckboxItem,
  MenubarRadioItem,
  MenubarLabel,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSubTrigger,
  MenubarSubContent,
}
