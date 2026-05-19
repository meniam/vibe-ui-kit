/**
 * Resizable — панели с изменяемым размером (обёртка над react-resizable-panels).
 *
 * Составной API:
 *   ResizablePanelGroup — контейнер группы; управляет направлением разделения
 *     (direction: "horizontal" | "vertical" — проп самой библиотеки).
 *   ResizablePanel — отдельная панель с начальным размером (defaultSize).
 *   ResizableHandle — разделитель между панелями.
 *
 * ResizableHandle:
 *   withHandle?: boolean (Default: false) — показывает визуальную ручку-грип по центру.
 *   Автоматически поворачивается при vertical-группе через data-атрибут.
 *
 * @example
 *   <ResizablePanelGroup direction="horizontal">
 *     <ResizablePanel defaultSize={50}>Левая панель</ResizablePanel>
 *     <ResizableHandle withHandle />
 *     <ResizablePanel defaultSize={50}>Правая панель</ResizablePanel>
 *   </ResizablePanelGroup>
 */
import * as React from 'react'
import { Group, Panel, Separator } from 'react-resizable-panels'

import { resizableHandle } from './Resizable.variants'

import { cn } from '@/lib/utils'

const GripVerticalIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M8.5 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM8.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM8.5 18a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM18.5 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM18.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM18.5 18a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
  </svg>
)

const ResizablePanelGroup = Group
ResizablePanelGroup.displayName = 'ResizablePanelGroup'

const ResizablePanel = Panel
ResizablePanel.displayName = 'ResizablePanel'

export interface ResizableHandleProps extends React.ComponentPropsWithoutRef<typeof Separator> {
  withHandle?: boolean
}

function ResizableHandle({ withHandle = false, className, ...props }: ResizableHandleProps) {
  return (
    <Separator className={cn(resizableHandle({ withHandle }), className)} {...props}>
      {withHandle && (
        <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border border-default-200 bg-white">
          <GripVerticalIcon />
        </div>
      )}
    </Separator>
  )
}

ResizableHandle.displayName = 'ResizableHandle'

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
