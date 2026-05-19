/**
 * Sidebar — вертикальная навигационная панель.
 *
 * variant: default | dark (Default: default)
 * width: sm | md | lg | xl (Default: md)
 *
 * variant передаётся через React Context и автоматически применяется ко всем дочерним частям.
 *
 * Составной API:
 *   Sidebar — корневой <aside>; задаёт variant и width
 *   SidebarHeader — верхняя секция с нижней границей
 *   SidebarContent — прокручиваемая средняя часть
 *   SidebarFooter — нижняя секция с верхней границей
 *   SidebarGroup — группа пунктов меню
 *   SidebarGroupLabel — подпись группы (uppercase, мелкий текст)
 *   SidebarMenu — список <ul>
 *   SidebarMenuItem — элемент списка <li>
 *   SidebarMenuButton — кнопка пункта; isActive=true подсвечивает активный элемент
 *
 * @example
 *   <Sidebar variant="default" width="md">
 *     <SidebarHeader>Логотип</SidebarHeader>
 *     <SidebarContent>
 *       <SidebarGroup>
 *         <SidebarMenu>
 *           <SidebarMenuItem>
 *             <SidebarMenuButton isActive>Главная</SidebarMenuButton>
 *           </SidebarMenuItem>
 *         </SidebarMenu>
 *       </SidebarGroup>
 *     </SidebarContent>
 *   </Sidebar>
 */
import * as React from 'react'

import {
  sidebarContent,
  sidebarFooter,
  sidebarGroup,
  sidebarGroupLabel,
  sidebarHeader,
  sidebarMenu,
  sidebarMenuButton,
  sidebarMenuItem,
  sidebarRoot,
  type SidebarVariant,
  type SidebarWidth,
} from './Sidebar.variants'

import { cn } from '@/lib/utils'

// ── Context ───────────────────────────────────────────────────────────────────

const SidebarContext = React.createContext<{ variant: SidebarVariant }>({ variant: 'default' })

// ── Root ──────────────────────────────────────────────────────────────────────

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  variant?: SidebarVariant
  width?: SidebarWidth
}

function Sidebar({
  variant = 'default',
  width = 'md',
  className,
  children,
  ...props
}: SidebarProps) {
  return (
    <SidebarContext.Provider value={{ variant }}>
      <aside className={cn(sidebarRoot({ variant, width }), className)} {...props}>
        {children}
      </aside>
    </SidebarContext.Provider>
  )
}

Sidebar.displayName = 'Sidebar'

// ── Header ────────────────────────────────────────────────────────────────────

export type SidebarHeaderProps = React.HTMLAttributes<HTMLDivElement>

function SidebarHeader({ className, ...props }: SidebarHeaderProps) {
  const { variant } = React.useContext(SidebarContext)

  return <div className={cn(sidebarHeader({ variant }), className)} {...props} />
}

SidebarHeader.displayName = 'SidebarHeader'

// ── Content ───────────────────────────────────────────────────────────────────

export type SidebarContentProps = React.HTMLAttributes<HTMLDivElement>

function SidebarContent({ className, ...props }: SidebarContentProps) {
  return <div className={cn(sidebarContent(), className)} {...props} />
}

SidebarContent.displayName = 'SidebarContent'

// ── Footer ────────────────────────────────────────────────────────────────────

export type SidebarFooterProps = React.HTMLAttributes<HTMLDivElement>

function SidebarFooter({ className, ...props }: SidebarFooterProps) {
  const { variant } = React.useContext(SidebarContext)

  return <div className={cn(sidebarFooter({ variant }), className)} {...props} />
}

SidebarFooter.displayName = 'SidebarFooter'

// ── Group ─────────────────────────────────────────────────────────────────────

export type SidebarGroupProps = React.HTMLAttributes<HTMLDivElement>

function SidebarGroup({ className, ...props }: SidebarGroupProps) {
  return <div className={cn(sidebarGroup(), className)} {...props} />
}

SidebarGroup.displayName = 'SidebarGroup'

// ── GroupLabel ────────────────────────────────────────────────────────────────

export type SidebarGroupLabelProps = React.HTMLAttributes<HTMLDivElement>

function SidebarGroupLabel({ className, ...props }: SidebarGroupLabelProps) {
  const { variant } = React.useContext(SidebarContext)

  return <div className={cn(sidebarGroupLabel({ variant }), className)} {...props} />
}

SidebarGroupLabel.displayName = 'SidebarGroupLabel'

// ── Menu ──────────────────────────────────────────────────────────────────────

export type SidebarMenuProps = React.HTMLAttributes<HTMLUListElement>

function SidebarMenu({ className, ...props }: SidebarMenuProps) {
  return <ul className={cn(sidebarMenu(), className)} {...props} />
}

SidebarMenu.displayName = 'SidebarMenu'

// ── MenuItem ──────────────────────────────────────────────────────────────────

export type SidebarMenuItemProps = React.HTMLAttributes<HTMLLIElement>

function SidebarMenuItem({ className, ...props }: SidebarMenuItemProps) {
  return <li className={cn(sidebarMenuItem(), className)} {...props} />
}

SidebarMenuItem.displayName = 'SidebarMenuItem'

// ── MenuButton ────────────────────────────────────────────────────────────────

export interface SidebarMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean
}

function SidebarMenuButton({ isActive = false, className, ...props }: SidebarMenuButtonProps) {
  const { variant } = React.useContext(SidebarContext)

  return (
    <button
      type="button"
      className={cn(sidebarMenuButton({ variant, isActive }), className)}
      {...props}
    />
  )
}

SidebarMenuButton.displayName = 'SidebarMenuButton'

export {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
}
