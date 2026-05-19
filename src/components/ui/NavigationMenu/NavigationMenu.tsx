/**
 * NavigationMenu — горизонтальное навигационное меню с выпадающими панелями
 * (на основе Radix UI NavigationMenu).
 *
 * Составной API:
 *   NavigationMenuRoot — корневой контейнер; автоматически включает Viewport.
 *   NavigationMenuList — `<ul>` со списком пунктов меню.
 *   NavigationMenuItem — `<li>` — один пункт (прямой ре-экспорт Radix).
 *   NavigationMenuTrigger — кнопка с иконкой шеврона; открывает Content.
 *   NavigationMenuContent — содержимое выпадающей панели.
 *   NavigationMenuLink — стилизованная ссылка внутри Content.
 *   NavigationMenuViewport — плавающий контейнер для Content (встроен в Root).
 *   NavigationMenuIndicator — стрелка-индикатор активного пункта.
 *
 * @example
 *   <NavigationMenuRoot>
 *     <NavigationMenuList>
 *       <NavigationMenuItem>
 *         <NavigationMenuTrigger>Продукты</NavigationMenuTrigger>
 *         <NavigationMenuContent>
 *           <NavigationMenuLink href="/docs">Документация</NavigationMenuLink>
 *         </NavigationMenuContent>
 *       </NavigationMenuItem>
 *     </NavigationMenuList>
 *   </NavigationMenuRoot>
 */
import * as RadixNav from '@radix-ui/react-navigation-menu'
import * as React from 'react'

import {
  navigationMenuContent,
  navigationMenuIndicator,
  navigationMenuLink,
  navigationMenuList,
  navigationMenuRoot,
  navigationMenuTrigger,
  navigationMenuViewport,
} from './NavigationMenu.variants'

import { cn } from '@/lib/utils'

const ChevronDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
      clipRule="evenodd"
    />
  </svg>
)

// ── Root ──────────────────────────────────────────────────────────────────────

export type NavigationMenuRootProps = React.ComponentPropsWithoutRef<typeof RadixNav.Root>

function NavigationMenuRoot({ className, children, ...props }: NavigationMenuRootProps) {
  return (
    <RadixNav.Root className={cn(navigationMenuRoot(), className)} {...props}>
      {children}
      <NavigationMenuViewport />
    </RadixNav.Root>
  )
}

NavigationMenuRoot.displayName = 'NavigationMenuRoot'

// ── List ──────────────────────────────────────────────────────────────────────

export type NavigationMenuListProps = React.ComponentPropsWithoutRef<typeof RadixNav.List>

function NavigationMenuList({ className, ...props }: NavigationMenuListProps) {
  return <RadixNav.List className={cn(navigationMenuList(), className)} {...props} />
}

NavigationMenuList.displayName = 'NavigationMenuList'

// ── Item ──────────────────────────────────────────────────────────────────────

const NavigationMenuItem = RadixNav.Item

// ── Trigger ───────────────────────────────────────────────────────────────────

export type NavigationMenuTriggerProps = React.ComponentPropsWithoutRef<typeof RadixNav.Trigger>

function NavigationMenuTrigger({ className, children, ...props }: NavigationMenuTriggerProps) {
  return (
    <RadixNav.Trigger className={cn(navigationMenuTrigger(), className)} {...props}>
      {children}
      <ChevronDownIcon />
    </RadixNav.Trigger>
  )
}

NavigationMenuTrigger.displayName = 'NavigationMenuTrigger'

// ── Content ───────────────────────────────────────────────────────────────────

export type NavigationMenuContentProps = React.ComponentPropsWithoutRef<typeof RadixNav.Content>

function NavigationMenuContent({ className, ...props }: NavigationMenuContentProps) {
  return <RadixNav.Content className={cn(navigationMenuContent(), className)} {...props} />
}

NavigationMenuContent.displayName = 'NavigationMenuContent'

// ── Link ──────────────────────────────────────────────────────────────────────

export type NavigationMenuLinkProps = React.ComponentPropsWithoutRef<typeof RadixNav.Link>

function NavigationMenuLink({ className, ...props }: NavigationMenuLinkProps) {
  return <RadixNav.Link className={cn(navigationMenuLink(), className)} {...props} />
}

NavigationMenuLink.displayName = 'NavigationMenuLink'

// ── Viewport ──────────────────────────────────────────────────────────────────

export type NavigationMenuViewportProps = React.ComponentPropsWithoutRef<typeof RadixNav.Viewport>

function NavigationMenuViewport({ className, ...props }: NavigationMenuViewportProps) {
  return (
    <div className="absolute left-0 top-full flex justify-center">
      <RadixNav.Viewport className={cn(navigationMenuViewport(), className)} {...props} />
    </div>
  )
}

NavigationMenuViewport.displayName = 'NavigationMenuViewport'

// ── Indicator ─────────────────────────────────────────────────────────────────

export type NavigationMenuIndicatorProps = React.ComponentPropsWithoutRef<typeof RadixNav.Indicator>

function NavigationMenuIndicator({ className, ...props }: NavigationMenuIndicatorProps) {
  return (
    <RadixNav.Indicator className={cn(navigationMenuIndicator(), className)} {...props}>
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-white border border-default-200 shadow-md" />
    </RadixNav.Indicator>
  )
}

NavigationMenuIndicator.displayName = 'NavigationMenuIndicator'

export {
  NavigationMenuRoot,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuViewport,
  NavigationMenuIndicator,
}
