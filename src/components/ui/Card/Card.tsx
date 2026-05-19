/**
 * Card — карточка-контейнер с заголовком, описанием, телом и подвалом.
 *
 * variant: default | ghost | raised (Default: default) — визуальный стиль рамки и тени
 *
 * Составной API:
 *   Card            — корневой контейнер <div>
 *   CardHeader      — верхний блок с отступами для Title и Description
 *   CardTitle       — заголовок карточки <h3>
 *   CardDescription — вспомогательный текст <p>
 *   CardContent     — основное тело карточки <div>
 *   CardFooter      — нижний блок <div> для действий
 *
 * @example
 *   <Card variant="raised">
 *     <CardHeader>
 *       <CardTitle>Заголовок</CardTitle>
 *       <CardDescription>Краткое описание</CardDescription>
 *     </CardHeader>
 *     <CardContent>Контент карточки</CardContent>
 *     <CardFooter><Button>Действие</Button></CardFooter>
 *   </Card>
 */
import * as React from 'react'

import {
  card,
  cardContent,
  cardDescription,
  cardFooter,
  cardHeader,
  cardTitle,
  type CardVariant,
} from './Card.variants'

import { cn } from '@/lib/utils'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
}

function Card({ variant, className, ...props }: CardProps) {
  return <div className={cn(card({ variant }), className)} {...props} />
}

Card.displayName = 'Card'

export type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>

function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div className={cn(cardHeader(), className)} {...props} />
}

CardHeader.displayName = 'CardHeader'

export type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement>

function CardTitle({ className, ...props }: CardTitleProps) {
  return <h3 className={cn(cardTitle(), className)} {...props} />
}

CardTitle.displayName = 'CardTitle'

export type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>

function CardDescription({ className, ...props }: CardDescriptionProps) {
  return <p className={cn(cardDescription(), className)} {...props} />
}

CardDescription.displayName = 'CardDescription'

export type CardContentProps = React.HTMLAttributes<HTMLDivElement>

function CardContent({ className, ...props }: CardContentProps) {
  return <div className={cn(cardContent(), className)} {...props} />
}

CardContent.displayName = 'CardContent'

export type CardFooterProps = React.HTMLAttributes<HTMLDivElement>

function CardFooter({ className, ...props }: CardFooterProps) {
  return <div className={cn(cardFooter(), className)} {...props} />
}

CardFooter.displayName = 'CardFooter'

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
