/**
 * Pagination — компонент постраничной навигации на базе нативных HTML-элементов.
 *
 * Составной API:
 *   PaginationRoot — `<nav aria-label="pagination">`.
 *   PaginationContent — `<ul>` с flex-раскладкой.
 *   PaginationItem — `<li>` — обёртка для одного элемента.
 *   PaginationLink — `<a>` с вариантами стиля; isActive выделяет текущую страницу.
 *   PaginationPrevious — ссылка «Назад» со стрелкой влево; label переопределяет текст.
 *   PaginationNext — ссылка «Далее» со стрелкой вправо; label переопределяет текст.
 *   PaginationEllipsis — символ «…» для обозначения пропущенных страниц.
 *
 * variant (PaginationLink): default | primary (Default: default)
 * size (PaginationLink): xs | sm | md | lg | xl (Default: md)
 *
 * @example
 *   <PaginationRoot>
 *     <PaginationContent>
 *       <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
 *       <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
 *       <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
 *       <PaginationItem><PaginationEllipsis /></PaginationItem>
 *       <PaginationItem><PaginationNext href="#" /></PaginationItem>
 *     </PaginationContent>
 *   </PaginationRoot>
 */
import * as React from 'react'

import {
  paginationContent,
  paginationEllipsis,
  paginationLink,
  paginationRoot,
  type PaginationSize,
  type PaginationVariant,
} from './Pagination.variants'

import { cn } from '@/lib/utils'

const ChevronLeftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
      clipRule="evenodd"
    />
  </svg>
)

const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clipRule="evenodd"
    />
  </svg>
)

export type PaginationRootProps = React.ComponentPropsWithoutRef<'nav'>

function PaginationRoot({ className, ...props }: PaginationRootProps) {
  return <nav aria-label="pagination" className={cn(paginationRoot(), className)} {...props} />
}

PaginationRoot.displayName = 'PaginationRoot'

export type PaginationContentProps = React.ComponentPropsWithoutRef<'ul'>

function PaginationContent({ className, ...props }: PaginationContentProps) {
  return <ul className={cn(paginationContent(), className)} {...props} />
}

PaginationContent.displayName = 'PaginationContent'

export type PaginationItemProps = React.ComponentPropsWithoutRef<'li'>

function PaginationItem({ className, ...props }: PaginationItemProps) {
  return <li className={cn(className)} {...props} />
}

PaginationItem.displayName = 'PaginationItem'

export interface PaginationLinkProps extends React.ComponentPropsWithoutRef<'a'> {
  isActive?: boolean
  variant?: PaginationVariant
  size?: PaginationSize
}

function PaginationLink({
  isActive = false,
  variant,
  size,
  className,
  ...props
}: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? 'page' : undefined}
      className={cn(paginationLink({ variant, size, isActive }), className)}
      {...props}
    />
  )
}

PaginationLink.displayName = 'PaginationLink'

export interface PaginationPreviousProps extends PaginationLinkProps {
  label?: string
}

function PaginationPrevious({ label = 'Назад', className, ...props }: PaginationPreviousProps) {
  return (
    <PaginationLink
      aria-label="Перейти на предыдущую страницу"
      className={cn('gap-1', className)}
      {...props}
    >
      <ChevronLeftIcon />
      <span>{label}</span>
    </PaginationLink>
  )
}

PaginationPrevious.displayName = 'PaginationPrevious'

export interface PaginationNextProps extends PaginationLinkProps {
  label?: string
}

function PaginationNext({ label = 'Далее', className, ...props }: PaginationNextProps) {
  return (
    <PaginationLink
      aria-label="Перейти на следующую страницу"
      className={cn('gap-1', className)}
      {...props}
    >
      <span>{label}</span>
      <ChevronRightIcon />
    </PaginationLink>
  )
}

PaginationNext.displayName = 'PaginationNext'

export type PaginationEllipsisProps = React.ComponentPropsWithoutRef<'span'>

function PaginationEllipsis({ className, ...props }: PaginationEllipsisProps) {
  return (
    <span aria-hidden="true" className={cn(paginationEllipsis(), className)} {...props}>
      …
    </span>
  )
}

PaginationEllipsis.displayName = 'PaginationEllipsis'

export {
  PaginationRoot,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
}
