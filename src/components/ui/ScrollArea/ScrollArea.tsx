/**
 * ScrollArea — кастомная прокручиваемая область (на основе Radix UI ScrollArea).
 *
 * Удобный компонент — ScrollArea:
 *   orientation: vertical | horizontal | both (Default: vertical) — определяет,
 *   какие полосы прокрутки отображаются.
 *   viewportClassName — дополнительные классы для внутреннего Viewport.
 *
 * Составной API (для ручной сборки):
 *   ScrollAreaRoot — корневой контейнер.
 *   ScrollAreaViewport — область с прокручиваемым содержимым.
 *   ScrollAreaScrollbar — полоса прокрутки; orientation: vertical | horizontal (Default: vertical).
 *   ScrollAreaThumb — ползунок полосы прокрутки.
 *   ScrollAreaCorner — угловой элемент при двух одновременных полосах.
 *
 * @example
 *   <ScrollArea className="h-48 w-64 rounded border" orientation="both">
 *     <div className="p-4" style={{ width: 500 }}>Длинное содержимое…</div>
 *   </ScrollArea>
 */
import * as RadixScrollArea from '@radix-ui/react-scroll-area'
import * as React from 'react'

import {
  scrollAreaRoot,
  scrollAreaScrollbar,
  scrollAreaThumb,
  scrollAreaViewport,
} from './ScrollArea.variants'

import { cn } from '@/lib/utils'

// ── Primitives ────────────────────────────────────────────────────────────────

export type ScrollAreaRootProps = React.ComponentPropsWithoutRef<typeof RadixScrollArea.Root>

function ScrollAreaRoot({ className, ...props }: ScrollAreaRootProps) {
  return <RadixScrollArea.Root className={cn(scrollAreaRoot(), className)} {...props} />
}

ScrollAreaRoot.displayName = 'ScrollAreaRoot'

export type ScrollAreaViewportProps = React.ComponentPropsWithoutRef<
  typeof RadixScrollArea.Viewport
>

function ScrollAreaViewport({ className, ...props }: ScrollAreaViewportProps) {
  return <RadixScrollArea.Viewport className={cn(scrollAreaViewport(), className)} {...props} />
}

ScrollAreaViewport.displayName = 'ScrollAreaViewport'

export interface ScrollAreaScrollbarProps extends React.ComponentPropsWithoutRef<
  typeof RadixScrollArea.Scrollbar
> {
  orientation?: 'vertical' | 'horizontal'
}

function ScrollAreaScrollbar({
  className,
  orientation = 'vertical',
  ...props
}: ScrollAreaScrollbarProps) {
  return (
    <RadixScrollArea.Scrollbar
      orientation={orientation}
      className={cn(scrollAreaScrollbar({ orientation }), className)}
      {...props}
    />
  )
}

ScrollAreaScrollbar.displayName = 'ScrollAreaScrollbar'

export type ScrollAreaThumbProps = React.ComponentPropsWithoutRef<typeof RadixScrollArea.Thumb>

function ScrollAreaThumb({ className, ...props }: ScrollAreaThumbProps) {
  return <RadixScrollArea.Thumb className={cn(scrollAreaThumb(), className)} {...props} />
}

ScrollAreaThumb.displayName = 'ScrollAreaThumb'

const ScrollAreaCorner = RadixScrollArea.Corner
ScrollAreaCorner.displayName = 'ScrollAreaCorner'

// ── Convenience wrapper ───────────────────────────────────────────────────────

export interface ScrollAreaProps extends React.ComponentPropsWithoutRef<
  typeof RadixScrollArea.Root
> {
  orientation?: 'vertical' | 'horizontal' | 'both'
  viewportClassName?: string
}

function ScrollArea({
  className,
  viewportClassName,
  orientation = 'vertical',
  children,
  ...props
}: ScrollAreaProps) {
  return (
    <ScrollAreaRoot className={className} {...props}>
      <ScrollAreaViewport className={viewportClassName}>{children}</ScrollAreaViewport>
      {(orientation === 'vertical' || orientation === 'both') && (
        <ScrollAreaScrollbar orientation="vertical">
          <ScrollAreaThumb />
        </ScrollAreaScrollbar>
      )}
      {(orientation === 'horizontal' || orientation === 'both') && (
        <ScrollAreaScrollbar orientation="horizontal">
          <ScrollAreaThumb />
        </ScrollAreaScrollbar>
      )}
      <ScrollAreaCorner />
    </ScrollAreaRoot>
  )
}

ScrollArea.displayName = 'ScrollArea'

export {
  ScrollArea,
  ScrollAreaRoot,
  ScrollAreaViewport,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaCorner,
}
