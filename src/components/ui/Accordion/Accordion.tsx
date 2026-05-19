/**
 * Accordion — раскрывающийся список секций на базе Radix UI Accordion.
 *
 * Составной API:
 *   AccordionRoot    — корневой контейнер (принимает type="single"|"multiple")
 *   AccordionItem    — отдельная секция, обязателен prop value
 *   AccordionTrigger — кнопка-заголовок с анимированной иконкой шеврона
 *   AccordionContent — тело секции с анимацией раскрытия/закрытия
 *
 * Variant / mode / size не предусмотрены — стиль фиксирован.
 *
 * @example
 *   <AccordionRoot type="single" collapsible>
 *     <AccordionItem value="item-1">
 *       <AccordionTrigger>Заголовок</AccordionTrigger>
 *       <AccordionContent>Содержимое секции.</AccordionContent>
 *     </AccordionItem>
 *   </AccordionRoot>
 */
import * as RadixAccordion from '@radix-ui/react-accordion'
import * as React from 'react'

import {
  accordionContent,
  accordionContentInner,
  accordionItem,
  accordionRoot,
  accordionTrigger,
} from './Accordion.variants'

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

export type AccordionRootProps = React.ComponentPropsWithoutRef<typeof RadixAccordion.Root>

function AccordionRoot({ className, ...props }: AccordionRootProps) {
  return <RadixAccordion.Root className={cn(accordionRoot(), className)} {...props} />
}

AccordionRoot.displayName = 'AccordionRoot'

// ── Item ──────────────────────────────────────────────────────────────────────

export type AccordionItemProps = React.ComponentPropsWithoutRef<typeof RadixAccordion.Item>

function AccordionItem({ className, ...props }: AccordionItemProps) {
  return <RadixAccordion.Item className={cn(accordionItem(), className)} {...props} />
}

AccordionItem.displayName = 'AccordionItem'

// ── Trigger ───────────────────────────────────────────────────────────────────

export type AccordionTriggerProps = React.ComponentPropsWithoutRef<typeof RadixAccordion.Trigger>

function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps) {
  return (
    <RadixAccordion.Header className="flex">
      <RadixAccordion.Trigger className={cn(accordionTrigger(), className)} {...props}>
        {children}
        <ChevronDownIcon />
      </RadixAccordion.Trigger>
    </RadixAccordion.Header>
  )
}

AccordionTrigger.displayName = 'AccordionTrigger'

// ── Content ───────────────────────────────────────────────────────────────────

export type AccordionContentProps = React.ComponentPropsWithoutRef<typeof RadixAccordion.Content>

function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  return (
    <RadixAccordion.Content className={cn(accordionContent(), className)} {...props}>
      <div className={cn(accordionContentInner())}>{children}</div>
    </RadixAccordion.Content>
  )
}

AccordionContent.displayName = 'AccordionContent'

export { AccordionContent, AccordionItem, AccordionRoot, AccordionTrigger }
