/**
 * Tabs — вкладки на основе Radix UI Tabs.
 *
 * variant: default | primary | success | danger (Default: default)
 * mode: solid | underline | pill (Default: solid)
 * size: xs | sm | md | lg | xl (Default: md)
 *
 * variant и mode определяют визуальный стиль активной вкладки через compound variants.
 * Все три значения передаются через React Context — достаточно задать их один раз на TabsRoot.
 * TabsList и TabsTrigger могут локально переопределить mode / variant / size.
 *
 * Составной API:
 *   TabsRoot — корневой контейнер; хранит контекст variant/mode/size
 *   TabsList — полоса с кнопками вкладок; стиль зависит от mode
 *   TabsTrigger — кнопка вкладки; активируется по value
 *   TabsContent — панель содержимого; показывается при совпадении value
 *
 * @example
 *   <TabsRoot defaultValue="tab1" variant="primary" mode="underline" size="md">
 *     <TabsList>
 *       <TabsTrigger value="tab1">Первая</TabsTrigger>
 *       <TabsTrigger value="tab2">Вторая</TabsTrigger>
 *     </TabsList>
 *     <TabsContent value="tab1">Содержимое первой вкладки</TabsContent>
 *     <TabsContent value="tab2">Содержимое второй вкладки</TabsContent>
 *   </TabsRoot>
 */
import * as RadixTabs from '@radix-ui/react-tabs'
import * as React from 'react'

import {
  tabsContent,
  tabsList,
  tabsTrigger,
  type TabsMode,
  type TabsSize,
  type TabsVariant,
} from './Tabs.variants'

import { cn } from '@/lib/utils'

// ── Context ───────────────────────────────────────────────────────────────────

interface TabsContextValue {
  variant: TabsVariant
  mode: TabsMode
  size: TabsSize
}

const TabsContext = React.createContext<TabsContextValue>({
  variant: 'default',
  mode: 'solid',
  size: 'md',
})

// ── Root ──────────────────────────────────────────────────────────────────────

export interface TabsRootProps extends React.ComponentPropsWithoutRef<typeof RadixTabs.Root> {
  variant?: TabsVariant
  mode?: TabsMode
  size?: TabsSize
}

function TabsRoot({
  variant = 'default',
  mode = 'solid',
  size = 'md',
  className,
  children,
  ...props
}: TabsRootProps) {
  return (
    <TabsContext.Provider value={{ variant, mode, size }}>
      <RadixTabs.Root className={cn(className)} {...props}>
        {children}
      </RadixTabs.Root>
    </TabsContext.Provider>
  )
}

TabsRoot.displayName = 'TabsRoot'

// ── List ──────────────────────────────────────────────────────────────────────

export interface TabsListProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixTabs.List>,
  'asChild'
> {
  mode?: TabsMode
}

function TabsList({ mode: modeProp, className, ...props }: TabsListProps) {
  const ctx = React.useContext(TabsContext)
  const mode = modeProp ?? ctx.mode

  return <RadixTabs.List className={cn(tabsList({ mode }), className)} {...props} />
}

TabsList.displayName = 'TabsList'

// ── Trigger ───────────────────────────────────────────────────────────────────

export interface TabsTriggerProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixTabs.Trigger>,
  'asChild'
> {
  variant?: TabsVariant
  mode?: TabsMode
  size?: TabsSize
}

function TabsTrigger({
  variant: variantProp,
  mode: modeProp,
  size: sizeProp,
  className,
  ...props
}: TabsTriggerProps) {
  const ctx = React.useContext(TabsContext)
  const variant = variantProp ?? ctx.variant
  const mode = modeProp ?? ctx.mode
  const size = sizeProp ?? ctx.size

  return (
    <RadixTabs.Trigger className={cn(tabsTrigger({ variant, mode, size }), className)} {...props} />
  )
}

TabsTrigger.displayName = 'TabsTrigger'

// ── Content ───────────────────────────────────────────────────────────────────

export type TabsContentProps = Omit<
  React.ComponentPropsWithoutRef<typeof RadixTabs.Content>,
  'asChild'
>

function TabsContent({ className, ...props }: TabsContentProps) {
  return <RadixTabs.Content className={cn(tabsContent(), className)} {...props} />
}

TabsContent.displayName = 'TabsContent'

export { TabsRoot, TabsList, TabsTrigger, TabsContent }
