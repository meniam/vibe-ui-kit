/**
 * Breadcrumb — навигационная цепочка («хлебные крошки»).
 *
 * Составной API:
 *   BreadcrumbRoot      — корневой <nav aria-label="breadcrumb">
 *   BreadcrumbList      — список-обёртка <ol>
 *   BreadcrumbItem      — элемент списка <li>
 *   BreadcrumbLink      — ссылка-шаг <a> с hover-эффектом
 *   BreadcrumbPage      — текущая страница <span> (aria-current="page")
 *   BreadcrumbSeparator — разделитель (по умолчанию «›»); принимает children для замены
 *   BreadcrumbEllipsis  — заглушка «…» для скрытых промежуточных шагов
 *
 * Variant / mode / size не предусмотрены — стиль фиксирован.
 *
 * @example
 *   <BreadcrumbRoot>
 *     <BreadcrumbList>
 *       <BreadcrumbItem><BreadcrumbLink href="/">Главная</BreadcrumbLink></BreadcrumbItem>
 *       <BreadcrumbSeparator />
 *       <BreadcrumbItem><BreadcrumbPage>Текущая страница</BreadcrumbPage></BreadcrumbItem>
 *     </BreadcrumbList>
 *   </BreadcrumbRoot>
 */
import * as React from 'react'

import {
  breadcrumbEllipsis,
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbList,
  breadcrumbPage,
  breadcrumbRoot,
  breadcrumbSeparator,
} from './Breadcrumb.variants'

import { cn } from '@/lib/utils'

const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clipRule="evenodd"
    />
  </svg>
)

export type BreadcrumbRootProps = React.ComponentPropsWithoutRef<'nav'>

function BreadcrumbRoot({ className, ...props }: BreadcrumbRootProps) {
  return <nav aria-label="breadcrumb" className={cn(breadcrumbRoot(), className)} {...props} />
}

BreadcrumbRoot.displayName = 'BreadcrumbRoot'

export type BreadcrumbListProps = React.ComponentPropsWithoutRef<'ol'>

function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return <ol className={cn(breadcrumbList(), className)} {...props} />
}

BreadcrumbList.displayName = 'BreadcrumbList'

export type BreadcrumbItemProps = React.ComponentPropsWithoutRef<'li'>

function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return <li className={cn(breadcrumbItem(), className)} {...props} />
}

BreadcrumbItem.displayName = 'BreadcrumbItem'

export type BreadcrumbLinkProps = React.ComponentPropsWithoutRef<'a'>

function BreadcrumbLink({ className, ...props }: BreadcrumbLinkProps) {
  return <a className={cn(breadcrumbLink(), className)} {...props} />
}

BreadcrumbLink.displayName = 'BreadcrumbLink'

export type BreadcrumbPageProps = React.ComponentPropsWithoutRef<'span'>

function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      role="link"
      aria-current="page"
      aria-disabled="true"
      className={cn(breadcrumbPage(), className)}
      {...props}
    />
  )
}

BreadcrumbPage.displayName = 'BreadcrumbPage'

export interface BreadcrumbSeparatorProps extends React.ComponentPropsWithoutRef<'li'> {
  children?: React.ReactNode
}

function BreadcrumbSeparator({ children, className, ...props }: BreadcrumbSeparatorProps) {
  return (
    <li
      role="presentation"
      aria-hidden="true"
      className={cn(breadcrumbSeparator(), className)}
      {...props}
    >
      {children ?? <ChevronRightIcon />}
    </li>
  )
}

BreadcrumbSeparator.displayName = 'BreadcrumbSeparator'

export type BreadcrumbEllipsisProps = React.ComponentPropsWithoutRef<'li'>

function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsisProps) {
  return (
    <li className={cn(breadcrumbEllipsis(), className)} {...props}>
      <span aria-hidden="true">…</span>
      <span className="sr-only">Больше страниц</span>
    </li>
  )
}

BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis'

export {
  BreadcrumbRoot,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
